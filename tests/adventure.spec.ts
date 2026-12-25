import { test, expect } from '@playwright/test'
test('first arrival, local save, map, recovery and real travel', async ({ browser }) => {
  test.setTimeout(360000)
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    deviceScaleFactor: 0.65,
  })
  page.setDefaultTimeout(65000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('dialog', (d) => d.accept())
  const tap = async (name: string) => page.getByRole('button', { name, exact: true }).first().tap()
  const shot = async (name: string) => page.screenshot({ path: 'test-results/' + name + '.png' })
  await page.goto('/')
  await page.locator('#book input').fill('Reed')
  await shot('welcome')
  await tap('Amber')
  await shot('road')
  await tap('Gather Herb')
  await tap('Guide')
  await tap('Collect welcome gift')
  await tap('Settings')
  await tap('Save now')
  await expect(page.locator('.note')).toHaveText('Saved locally', { timeout: 30000 })
  const download = page.waitForEvent('download')
  await tap('Export JSON')
  const path = await (await download).path()
  await page.reload()
  await page.locator('#loading').waitFor({ state: 'detached' })
  await tap('Bag')
  await expect(page.locator('#book h2').first()).toContainText('Reed · 140 G')
  await shot('bag')
  await tap('Travel')
  await page.getByRole('button', { name: /Whispering Forest/ }).tap()
  await page.locator('#foe').waitFor()
  await shot('forest')
  await tap('Route')
  await tap('Return to Greenvale')
  await page.locator('#foe').waitFor({ state: 'hidden' })
  await tap('Guide')
  await tap('Settings')
  const choose = page.waitForEvent('filechooser')
  await tap('Import JSON')
  await (await choose).setFiles(path)
  await page.locator('#book').waitFor({ state: 'hidden' })
  await page.evaluate(
    () =>
      new Promise<void>((ok, fail) => {
        const req = indexedDB.open('everland-greenvale')
        req.onsuccess = () => {
          const t = req.result.transaction('world', 'readwrite')
          t.objectStore('world').put({ version: 9 }, 'current')
          t.oncomplete = () => ok()
          t.onerror = () => fail(t.error)
        }
      }),
  )
  await page.reload()
  await page.locator('#loading').waitFor({ state: 'detached' })
  await tap('Bag')
  await expect(page.locator('#book h2').first()).toContainText('Reed · 140 G')
  expect(errors).toEqual([])
  await page.close()
})
