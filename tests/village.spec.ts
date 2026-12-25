import { expect, test } from '@playwright/test'

test('Greenvale directory and a complete visit home', async ({ browser }) => {
  test.setTimeout(240000)
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    deviceScaleFactor: 0.74,
  })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  await page.goto('/?audit')
  await page.waitForSelector('canvas[data-frame]', { timeout: 75000 })
  const read = () => page.locator('canvas').evaluate((c) => JSON.parse(c.dataset.frame!))
  const screen = async (name: string) => page.screenshot({ path: 'test-results/' + name + '.png' })
  await expect(page.locator('#bubble strong')).toHaveText('Mira')
  await screen('arrival-mobile')
  await page.locator('#atlas').tap()
  await expect(page.locator('#map li')).toHaveCount(15)
  expect(await page.locator('#map').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await screen('map')
  await page.locator('#map button').tap()
  // Send both keys in one event turn even on a CPU-only renderer.
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        function keys(type: string) {
          for (const code of ['KeyW', 'KeyA', 'ShiftLeft'])
            window.dispatchEvent(new KeyboardEvent(type, { code }))
        }
        keys('keydown')
        let ticks = 0
        function step() {
          if (!document.querySelector<HTMLButtonElement>('#enter')!.hidden) {
            keys('keyup')
            resolve()
            return
          }
          if (++ticks > 240) {
            keys('keyup')
            reject(Error('No front door prompt'))
            return
          }
          requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }),
  )
  await expect(page.locator('#enter')).toContainText('Your cottage')
  await page.locator('#enter').tap()
  await expect.poll(async () => (await read()).zone, { timeout: 40000 }).toBe('home')
  await expect(page.locator('h1')).toHaveText('Your cottage')
  await screen('cottage-phone')
  await page.setViewportSize({ width: 1030, height: 670 })
  await page.waitForTimeout(650)
  await screen('cottage')
  await page.keyboard.down('s')
  await expect(page.locator('#enter')).toHaveText('Return outside', { timeout: 30000 })
  await page.keyboard.up('s')
  await page.keyboard.press('e')
  await expect.poll(async () => (await read()).zone, { timeout: 40000 }).toBe('village')
  await expect(page.locator('h1')).toHaveText('Greenvale Village')
  expect((await read()).x).toBeCloseTo(-4.556)
  await screen('back')
  expect(errors).toEqual([])
  await page.close()
})
