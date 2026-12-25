import {regions} from '../config/content'
import { areas, buildings, distance, door, roads } from '../world/plan'
import type { Zones } from '../world/zones'
import { tune } from '../config/tuning'

const north = 23
const coord = (n: number) => ((n + north) / 46) * 460
const marker = (x: number, z: number) => 'translate(' + coord(x) + ' ' + coord(z) + ')'
const sites = [...buildings.map((b) => ({ ...door(b), name: b.name })), ...areas]
export function villageUI(zones: Zones) {
  const title = document.querySelector('h1')!
  const button = document.querySelector<HTMLButtonElement>('#enter')!
  const map = document.querySelector<HTMLDialogElement>('#map')!
  const mapBtn = document.querySelector<HTMLButtonElement>('#atlas')!
  const bubble = document.createElement('div')
  bubble.id = 'bubble'
  const face = document.createElement('strong'),
    speech = document.createElement('span')
  bubble.append(face, speech)
  bubble.hidden = true
  document.body.append(bubble)
  const caption = document.querySelector<HTMLElement>('#district')!
  const svg = map.querySelector('svg')!
  const pond = tune.pond
  svg.innerHTML = `
 <rect width="460" height="460" rx="22" fill="#a8c675"/>
 <rect x="${coord(5) - 19}" y="0" width="38" height="460" fill="#5baeb4"/>
 <circle transform="${marker(pond.x, pond.z)}" r="48" fill="#5baeb4"/>
 ${roads.map(({ x, z, w, d }) => `<rect x="${coord(x) - 5 * w}" y="${coord(z) - 5 * d}" width="${w * 10}" height="${d * 10}" fill="#f8df9d"/>`).join('')}
 ${[tune.bridgeZ, tune.northBridge].map((z) => `<rect x="254" y="${coord(z) - 13}" width="52" height="26" fill="#b27343"/>`).join('')}
 ${buildings.map((b) => `<path transform="${marker(b.x, b.z)}" d="M-21 15V-4L0-20 21-4V15Z" fill="${b.color}" stroke="#fff3bf" stroke-width="4"/>`).join('')}
 ${sites.map(({ x, z }, i) => `<g transform="${marker(x, z)}"><circle r="14" fill="#254e43"/><text y="6" text-anchor="middle" fill="#fff4ca" font-size="17">${i + 1}</text></g>`).join('')}
 <g id="here"><circle r="12" fill="#cf4737" stroke="white" stroke-width="4"/><circle r="4" fill="white"/></g>`
  map.querySelector('ol')!.innerHTML = sites.map((s) => '<li>' + s.name + '</li>').join('')
  function show() {
    if (map.open) {
      map.close()
      return
    }
    const pos = zones.current ? door(zones.current) : zones.player
    svg.querySelector('#here')!.setAttribute('transform', marker(pos.x, pos.z))
    map.showModal()
  }
  map.querySelector('button')!.onclick = () => map.close()
  const change = (el: HTMLElement, t: string) => {
    if (el.textContent !== t) el.textContent = t
  }
  function update() {
    const site = zones.current
    if(zones.region>=0){change(title,regions[zones.region][0]);bubble.hidden=button.hidden=caption.hidden=true;return}
    change(title, site?.name ?? 'Greenvale Village')
    const action = zones.action
    button.hidden = !action
    change(button, action === 'Leave' ? 'Return outside' : action ? 'Enter · ' + action.name : '')
    const landmark = areas.find((a) => distance(zones.player, a) < (a.name === 'Lily Pond' ? 4 : 3.6))
    const nearby = buildings.find((b) => distance(zones.player, door(b)) < 4.4)
    const local = site ? 'Walk to the teal exit mat' : (landmark?.name ?? nearby?.name ?? '')
    change(caption, local)
    const speaker = zones.speaker
    bubble.hidden = !speaker || !!action
    if (speaker) {
      change(face, speaker.name)
      change(speech, speaker.line)
    }
    caption.hidden = !local || !!action || !bubble.hidden
  }
  return { update, show, map, mapBtn, button }
}
