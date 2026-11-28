import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-11-28T12:00:00Z'))
})

test('search through booking confirmation and persistent tickets', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })

  await page.goto('/')
  const search = page.getByRole('searchbox', { name: 'ღონისძიების ძიება' })
  await search.fill('  თბილისი ღამით  ')
  await search.press('Enter')
  await expect(page).toHaveURL(/q=/)
  await page.getByLabel('ქალაქი', { exact: true }).selectOption('tbilisi')
  await page.getByLabel('კატეგორია', { exact: true }).selectOption('music')
  await page.getByLabel('დალაგება', { exact: true }).selectOption('price_desc')
  await page.reload()
  await expect(search).toHaveValue('თბილისი ღამით')
  await expect(page.getByLabel('ქალაქი', { exact: true })).toHaveValue('tbilisi')
  await expect(page.getByLabel('კატეგორია', { exact: true })).toHaveValue('music')
  await expect(page.getByLabel('დალაგება', { exact: true })).toHaveValue('price_desc')

  await page.getByRole('region', { name: 'ღონისძიებები', exact: true }).getByRole('link', { name: /თბილისი ღამით/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'თბილისი ღამით' })).toBeVisible()
  await expect(page).toHaveTitle('თბილისი ღამით — EVENTO.GE')
  await expect(page.locator('head title')).toHaveCount(1)
  await page.screenshot({ path: 'output/playwright/event.png' })
  await page.getByRole('link', { name: 'ბილეთის დაჯავშნა' }).click()
  await page.getByLabel('რაოდენობა').fill('2')
  await page.getByLabel('სახელი და გვარი').fill('ნინა ბერიძე')
  await page.getByLabel('ელფოსტა').fill('demo@example.com')
  await expect(page.getByText('90 ₾', { exact: true })).toBeVisible()
  await page.screenshot({ path: 'output/playwright/checkout.png' })
  await page.getByRole('button', { name: 'დემო ჯავშნის დადასტურება' }).click()
  await expect(page).toHaveURL(/\/bookings\/[0-9a-f-]+\/confirmation$/)
  await expect(page.getByRole('heading', { name: 'დემო ჯავშანი დადასტურდა' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'დემო ჯავშანი დადასტურდა' })).toBeVisible()
  await page.screenshot({ path: 'output/playwright/confirmation.png' })
  await page.getByRole('main').getByRole('link', { name: 'ჩემი ბილეთები' }).click()
  await page.reload()
  await expect(page.getByRole('main').getByRole('article')).toHaveCount(1)
  await expect(page.getByText('დემო ჯავშანი', { exact: true })).toBeVisible()
  await page.screenshot({ path: 'output/playwright/my-tickets.png' })
  expect(errors).toEqual([])
})

test('favorites persist and carousel supports clicks and arrow keys', async ({ page }) => {
  await page.goto('/')
  const carousel = page.getByRole('region', { name: 'გამორჩეული ღონისძიებები' })
  await expect(carousel.getByRole('heading', { name: 'თბილისი ღამით' })).toBeVisible()
  await expect(carousel.getByText('5 დეკემბერი · 22:00', { exact: true })).toBeVisible()
  await carousel.getByRole('button', { name: 'შემდეგი ღონისძიება', exact: true }).click()
  await expect(carousel.getByRole('heading', { name: 'ჯაზი ბათუმში' })).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(carousel.getByRole('heading', { name: 'თბილისი ღამით' })).toBeVisible()

  await page.getByRole('button', { name: 'რჩეული: თბილისი ღამით' }).click()
  await page.getByRole('navigation', { name: 'პირადი მენიუ' }).getByRole('link', { name: 'რჩეულები' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'რჩეული: თბილისი ღამით' })).toHaveAttribute('aria-pressed', 'true')
  await page.screenshot({ path: 'output/playwright/favorites.png' })
  await page.getByRole('button', { name: 'რჩეული: თბილისი ღამით' }).click()
  await expect(page.getByRole('heading', { name: 'რჩეულების სია ცარიელია' })).toBeVisible()

  await page.goto('/')
  await page.getByRole('navigation', { name: 'კატალოგის მალსახმობები' }).getByRole('link', { name: 'თეატრი' }).click()
  await expect(page).toHaveURL(/category=theater/)
  await expect(page.getByRole('region', { name: 'ღონისძიებები', exact: true }).getByRole('listitem')).toHaveCount(2)
})

test('direct routes handle unavailable events, free events and missing records', async ({ page }) => {
  const routes = [
    ['/checkout/winter-court', 'ბილეთები გაყიდულია'],
    ['/checkout/autumn-concert', 'ღონისძიება დასრულდა'],
    ['/checkout/short-films', 'ღონისძიება გაუქმებულია'],
    ['/events/missing', 'ღონისძიება ვერ მოიძებნა'],
    ['/checkout/missing', 'ღონისძიება ვერ მოიძებნა'],
    ['/bookings/missing/confirmation', 'ჯავშანი ვერ მოიძებნა'],
    ['/unknown-page', 'გვერდი ვერ მოიძებნა'],
  ]

  for (const [url, title] of routes) {
    await page.goto(url)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
  }

  await page.goto('/checkout/batumi-jazz')
  await expect(page.getByRole('option', { name: /წინა რიგი/ })).toBeDisabled()
  await page.goto('/checkout/open-air')
  await expect(page.getByText('უფასო', { exact: true })).toBeVisible()
  await page.goto('/?q=missing-event')
  await expect(page.getByRole('heading', { name: 'ღონისძიება ვერ მოიძებნა' })).toBeVisible()
  await page.getByRole('button', { name: 'ფილტრების გასუფთავება' }).click()
  await expect(page.getByRole('region', { name: 'ღონისძიებები', exact: true }).getByRole('listitem')).toHaveCount(12)
})

test('detail, checkout and footer fit on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/events/tbilisi-at-night')
  await expect(page.getByRole('heading', { level: 1, name: 'თბილისი ღამით' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)

  await page.getByRole('link', { name: 'ბილეთის დაჯავშნა' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'ბილეთის დაჯავშნა' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await page.screenshot({ path: 'output/playwright/checkout-360.png', fullPage: true })

  const footer = page.getByRole('contentinfo')
  await expect(footer.getByRole('link')).toHaveCount(4)
  await expect(footer.locator('p')).toHaveCount(0)
  await footer.screenshot({ path: 'output/playwright/footer-360.png' })
})

test('corrupt storage is safe to open', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('events-demo:favorites:v1', '{')
    localStorage.setItem('events-demo:bookings:v1', '{"schemaVersion":1,"items":[null]}')
  })
  await page.goto('/my-tickets')
  await expect(page.getByRole('heading', { name: 'ჯავშნები ჯერ არ გაქვს' })).toBeVisible()
  await page.goto('/favorites')
  await expect(page.getByRole('heading', { name: 'რჩეულების სია ცარიელია' })).toBeVisible()
})

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`catalog fits a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 950 })
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const catalog = page.getByRole('region', { name: 'ღონისძიებები', exact: true })
    await expect(catalog.getByRole('listitem')).toHaveCount(12)
    const sizes = await page.locator('main img').evaluateAll(async (images) => {
      const resized = images as HTMLImageElement[]
      await Promise.all(resized.map((image) => {
        image.loading = 'eager'
        return image.decode()
      }))
      return resized.map((image) => image.naturalWidth)
    })
    expect(sizes.every((width) => width > 0)).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
    if ([360, 768, 1440].includes(width)) {
      await page.screenshot({ path: `output/playwright/home-${width}.png` })
      await catalog.scrollIntoViewIfNeeded()
      await page.screenshot({ path: `output/playwright/catalog-${width}.png` })
    }
  })
}
