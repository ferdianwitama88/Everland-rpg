import { test, expect } from '@playwright/test'
for (const touch of [false, true])
  test(touch ? 'touch stick, sprint and rotation' : 'keyboard, camera, pause, reset', async ({ browser }) => {
    const page = await browser.newPage({
      hasTouch: touch,
      viewport: touch ? { width: 390, height: 844 } : { width: 1024, height: 640 },
      deviceScaleFactor: 0.65,
    })
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error') errors.push(e.text())
    })
    page.on('response', (r) => {
      if (!r.ok() && r.status() !== 304) errors.push(r.url())
    })
    await page.goto('/?audit')
    await page.waitForSelector('canvas[data-frame]', { timeout: 45000 })
    const read = () => page.locator('canvas').evaluate((c) => JSON.parse(c.dataset.frame!))
    console.log('spawn', await read())
    expect((await read()).gait).toBe('Idle')
    if (touch) {
      const cdp = await page.context().newCDPSession(page)
      const points = async (
        type: 'touchStart' | 'touchMove' | 'touchEnd',
        ...touchPoints: { x: number; y: number; id: number }[]
      ) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
      const start = { x: 73, y: 720, id: 1 },
        run = { x: 337, y: 733, id: 2 },
        move = { ...start, y: 675 }
      await points('touchStart', start)
      await points('touchStart', start, run)
      await points('touchMove', move, run)
      await expect.poll(async () => (await read()).gait, { timeout: 20000 }).toBe('Sprint')
      await points('touchEnd')
      expect((await read()).z).toBeLessThan(0)
      await points('touchStart', { x: 150, y: 380, id: 3 })
      await points('touchMove', { x: 230, y: 380, id: 3 })
      await points('touchEnd')
      await expect.poll(async () => (await read()).yaw, { timeout: 15000 }).toBeLessThan(0.45)
      await page.setViewportSize({ width: 844, height: 390 })
      await expect(page.locator('#stick')).toBeInViewport()
    } else {
      await page.keyboard.down('a')
      await expect.poll(async () => (await read()).x, { timeout: 20000 }).toBeLessThan(-0.12)
      await page.keyboard.up('a')
      await page.keyboard.press('r')
      await page.mouse.wheel(0, -220)
      await expect.poll(async () => (await read()).yaw, { timeout: 15000 }).toBeGreaterThan(0.5)
      await expect.poll(async () => (await read()).zoom, { timeout: 15000 }).toBeGreaterThan(1)
      await page.keyboard.press('Home')
      await expect.poll(async () => (await read()).zoom, { timeout: 20000 }).toBeLessThan(1.05)
    }
    await page.locator('#pause').click()
    await expect(page.locator('dialog:has(#resume)')).toBeVisible()
    const time = (await read()).time
    await page.waitForTimeout(300)
    expect((await read()).time).toBe(time)
    await page.locator('#resume').click()
    await expect.poll(async () => (await read()).time, { timeout: 20000 }).toBeGreaterThan(time)
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true)
    expect(errors).toEqual([])
    await page.close()
  })
