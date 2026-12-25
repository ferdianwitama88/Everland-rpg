import { build } from 'vite'
import { expect, test } from '@playwright/test'

// Serve the real storage adapter under an isolated test origin without loading WebGL.
test('first writer wins, stale sessions fail and a valid backup survives corruption', async ({ page }) => {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    build: { write: false, lib: { entry: 'src/save/store.ts', name: 'storage', formats: ['iife'] } },
  })
  const bundle = Array.isArray(result) ? result[0] : result
  if (!('output' in bundle)) throw Error('Expected a single library build')
  const code = bundle.output[0].code
  await page.route('http://127.0.0.1:4173/storage-test', (r) =>
    r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html><title>Storage</title>' }),
  )
  await page.goto('/storage-test')
  await page.addScriptTag({ content: code })
  const data = await page.evaluate(async () => {
    const { openStore } = (window as unknown as { storage: typeof import('../src/save/store') }).storage
    const a = await openStore(),
      b = await openStore()
    a.game.gold = 141
    await a.save(a.game)
    b.game.gold = 200
    const conflict = await b.save(b.game).then(
      () => false,
      () => true,
    )
    const first = await openStore()
    a.game.gold = 152
    await a.save(a.game)
    await new Promise<void>((resolve, reject) => {
      const req = indexedDB.open('everland-greenvale')
      req.onsuccess = () => {
        const tx = req.result.transaction('world', 'readwrite')
        tx.objectStore('world').put({ version: 2 }, 'current')
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error)
      }
    })
    const backup = await openStore()
    await backup.save(backup.game)
    const final = await openStore()
    return {
      conflict,
      first: first.game.gold,
      recovered: backup.recovered,
      gold: backup.game.gold,
      valid: !final.recovered,
    }
  })
  expect(data).toEqual({ conflict: true, first: 141, recovered: true, gold: 141, valid: true })
})
