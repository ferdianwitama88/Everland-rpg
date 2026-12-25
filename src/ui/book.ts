import { buildings, door, areas, distance } from '../world/plan'
import { items, skies, seasons, regions } from '../config/content'
import { use, commit, type Game, demand } from '../gameplay/state'
import { season } from '../gameplay/life'
import { gather, sources, nodeIndex, now } from '../gameplay/guild'
import { moves, type Move, type Encounter } from '../combat/encounter'
import { nearby } from '../world/homestead'
import { inventory, routes, journal, professions, home, merchant, local, site, type Page } from './pages'
import { validate } from '../save/store'
const pages: Record<string, (p: Page) => void> = {
  Actions: local,
  Bag: inventory,
  Travel: routes,
  Guild: professions,
  Journal: journal,
  Home: home,
  Business: merchant,
}
export function book(
  s: Game,
  io: {
    save: () => Promise<void>
    stop: () => void
    change: (go: boolean) => void
    enemy: () => Encounter
    friend: () => string | undefined
    fight: (m: Move) => string
    ready: () => boolean
  },
) {
  function element<K extends keyof HTMLElementTagNameMap>(tag: K, id: string) {
    const el = document.createElement(tag)
    el.id = id
    document.body.append(el)
    return el
  }
  const waypoints = [...buildings.map((b) => ({ ...door(b), name: b.name })), ...areas]
  const route = element('div', 'destination')
  const pointer = document.createElement('b'),
    destination = document.createElement('span')
  pointer.textContent = '↑'
  route.append(pointer, destination)
  const hud = element('div', 'vitals'),
    bar = element('div', 'quick'),
    tools = element('div', 'tools'),
    toast = element('div', 'notice'),
    combat = element('div', 'battle'),
    target = element('div', 'foe'),
    dialog = element('dialog', 'book')
  toast.setAttribute('role', 'status')
  toast.hidden = true
  dialog.setAttribute('aria-label', 'Field guide')
  dialog.innerHTML =
    '<div class="binding"><strong>Field guide</strong><button aria-label="Close guide">×</button></div><div class="tabs"></div><div role="status" class="note"></div><section></section>'
  const note = dialog.querySelector<HTMLElement>('.note')!,
    area = dialog.querySelector('section')!,
    tabs = dialog.querySelector<HTMLElement>('.tabs')!
  let page = 'Actions',
    timeout = 0
  function message(t: string) {
    clearTimeout(timeout)
    if (dialog.open) {
      note.textContent = t
      return
    }
    toast.hidden = false
    toast.textContent = t
    timeout = window.setTimeout(() => (toast.hidden = true), 2600)
  }
  function safe(f: () => void) {
    try {
      f()
    } catch (e) {
      message((e as Error).message)
    }
  }
  function button(parent: HTMLElement, label: string, run: () => void, style = '') {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = label
    b.className = style
    b.onclick = () => safe(run)
    parent.append(b)
    return b
  }
  dialog.querySelector('button')!.onclick = () => dialog.close()
  function edit(run: (d: Game) => void, go = false) {
    const unseen = items.filter((k) => !s.seen[k]),
      old = s.gold
    commit(s, run)
    const found = unseen.find((k) => s.seen[k])
    if (go) dialog.close()
    io.change(go)
    if (dialog.open) {
      const y = area.scrollTop
      render()
      area.scrollTop = y
    }
    if (go) return
    message(found ? 'New discovery · ' + found : old !== s.gold ? 'Gold · ' + s.gold : 'Done')
  }
  function show(k: string) {
    if (!io.ready() || document.querySelector('dialog[open]:not(#book)')) return
    io.stop()
    page = k
    note.textContent = ''
    toast.hidden = true
    if (!dialog.open) dialog.showModal()
    area.scrollTop = 0
    render()
  }
  const btn: Page['btn'] = (...args) => button(area, ...args)
  function settings(p: Page) {
    const { heading: h, line: l, act: a } = p
    h('Local save')
    l('Saved in this browser only. Clearing site data removes progress. Export before switching devices.')
    btn(
      'Save now',
      () =>
        void io
          .save()
          .then(() => message('Saved locally'))
          .catch((e) => message(e.message)),
    )
    btn('Export JSON', () => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([JSON.stringify(validate(s))], { type: 'application/json' }))
      link.download = 'Everland-day-' + s.day + '.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 2000)
    })
    btn('Import JSON', () => {
      const file = document.createElement('input')
      file.type = 'file'
      file.accept = '.json'
      file.onchange = async () => {
        try {
          const f = file.files?.[0]
          demand(f && f.size < 400000, 'Select a small JSON save.')
          const next = validate(JSON.parse(await f.text()))
          if (confirm('Replace your progress with ' + next.name + ' · Day ' + next.day + '?')) {
            await io.save()
            Object.assign(s, next)
            dialog.close()
            io.change(true)
            message('Journey restored')
          }
        } catch {
          message('Import failed. Check file or storage.')
        }
      }
      file.click()
    })
    h('Traveller')
    const name = document.createElement('input')
    name.value = s.name
    name.maxLength = 16
    name.setAttribute('aria-label', 'Character name')
    area.append(name)
    a('Rename', (d) => {
      d.name = name.value.trim()
      validate(d)
    })
    ;['Teal', 'Amber', 'Plum', 'Ocean'].forEach((n, i) =>
      a((s.outfit === i ? '✓ ' : '') + n, (d) => {
        d.outfit = i
      }),
    )
    h('Graphics')
    ;['Low', 'Medium', 'High'].forEach((n, i) =>
      a((s.quality === i ? '✓ ' : '') + n, (d) => {
        d.quality = i
      }),
    )
    h('Sound')
    for (const k of ['music', 'effects', 'ambience'] as const) {
      l(k + ' · ' + s[k] + '%')
      for (const v of [0, 25, 50, 75, 100])
        a(v + '%', (d) => {
          d[k] = v
        })
    }
  }
  function render() {
    area.replaceChildren()
    for (const b of tabs.children) b.classList.toggle('chosen', b.textContent === page)
    function write(tag: string, label: string) {
      const t = document.createElement(tag)
      t.textContent = label
      area.append(t)
    }
    const p: Page = {
      s,
      area,
      friend: io.friend(),
      enemy: io.enemy(),
      btn,
      heading: (t) => write('h2', t),
      line: (t) => write('p', t),
      show,
      act: (label, f, g) => btn(label, () => edit(f, g)),
    }
    if (page === 'Welcome') {
      p.heading('A new life in Greenvale')
      p.line(
        'Mira left you a cottage, tools and 120 gold. Pick the herb by the sign, then open Journal for a welcome gift.',
      )
      const n = document.createElement('input')
      n.value = s.name
      n.maxLength = 16
      n.setAttribute('aria-label', 'Traveller name')
      area.append(n)
      p.line('Choose your coat to begin.')
      ;['Teal', 'Amber', 'Plum', 'Ocean'].forEach((v, i) =>
        btn(v, () => {
          edit((d) => {
            d.name = n.value.trim()
            d.outfit = i
            d.created = true
            validate(d)
          })
          dialog.close()
        }),
      )
    } else (pages[page] ?? settings)(p)
  }
  for (const k of [...Object.keys(pages), 'Settings']) button(tabs, k, () => show(k))
  const hot = s.hot.map((_, i) => button(bar, '', () => edit((d) => use(d, d.hot[i]))))
  const context = button(tools, 'Actions', () => {
    const n = nearby(s)
    if (!s.room && n >= 0 && now(s) >= s.nodes[nodeIndex(s, n)].ready) {
      const k = sources(s)[n],
        before = s.bag[k],
        known = s.seen[k]
      edit((d) => gather(d, n))
      message(
        s.bag[k] === before
          ? 'Strike once more'
          : (known ? '' : 'Discovered · ') + k + ' +' + (s.bag[k] - before),
      )
    } else show('Actions')
  })
  button(tools, 'Guide', () => show('Journal'))
  button(tools, 'Bag', () => show('Bag'))
  const attacks = moves.map((m) => button(combat, m, () => message(io.fight(m))))
  window.addEventListener('keydown', (e) => {
    if (
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      document.querySelector('dialog[open]') ||
      !io.ready()
    )
      return
    const key = e.key.toLowerCase()
    if ('1234'.includes(key)) hot[Number(key) - 1]?.click()
    if (key === 'b') show('Bag')
    if (key === 'j') show('Journal')
    if (key === 'f') context.click()
    if (key === 't') show('Travel')
    if (s.region >= 0) attacks['xhcvz'.indexOf(key)]?.click()
  })
  function label(el: HTMLElement, t: string) {
    if (el.textContent !== t) el.textContent = t
  }
  function update(yaw: number) {
    const dest = waypoints[s.waypoint]
    route.hidden = !dest || !!s.room || s.region >= 0
    if (!route.hidden) {
      const d = distance(s, dest)
      label(destination, d < 2 ? 'Arrived · ' + dest.name : dest.name + ' · ' + Math.ceil(d) + ' m')
      pointer.style.transform = 'rotate(' + (Math.atan2(dest.x - s.x, s.z - dest.z) + yaw) + 'rad)'
    }
    const n = nearby(s),
      e = io.enemy(),
      hour = Math.floor(s.minutes / 60)
    label(
      hud,
      '♥ ' +
        Math.ceil(s.hp) +
        '   ⚡ ' +
        Math.floor(s.energy) +
        '   ◆ ' +
        Math.floor(s.mana) +
        '   ·   ' +
        s.gold +
        ' G\n' +
        seasons[season(s)] +
        ' ' +
        (((s.day - 1) % 30) + 1) +
        '   ' +
        hour +
        ':' +
        String(Math.floor(s.minutes % 60)).padStart(2, '0') +
        '   ' +
        skies[s.weather],
    )
    label(
      context,
      !s.room && n >= 0 && now(s) >= s.nodes[nodeIndex(s, n)].ready
        ? 'Gather ' + sources(s)[n]
        : s.room === 'home'
          ? 'Rest & craft'
          : site(s) === 'Kitchen garden'
            ? 'Garden'
            : s.region >= 0
              ? 'Route'
              : 'Actions',
    )
    hot.forEach((b, i) => {
      const k = s.hot[i]
      label(b, k + ' ' + s.bag[k])
      b.classList.toggle('chosen', Object.values(s.equip).includes(k))
    })
    combat.hidden = s.region < 0 || s.region === 3
    bar.hidden = !combat.hidden
    target.hidden = combat.hidden
    if (!target.hidden)
      label(
        target,
        e.hp
          ? e.title + ' · ' + e.hp + ' HP · ' + e.mode
          : s.region === 6 && s.puzzle < 3
            ? 'Solve the altar · Route'
            : 'Trail clear · Route',
      )
    document.body.classList.toggle('away', s.region >= 0)
    hud.title = regions[s.region]?.[0] ?? 'Greenvale'
  }
  return { show, update, message, dialog }
}
