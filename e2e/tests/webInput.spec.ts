import { test, expect } from '../../fixtures/fixtures'
import { webInputsData } from '../../test-data/webInputsData'
test('Goto website', async ({ page }) => {
  await page.goto('/')
})

for( const data of webInputsData) {
  // .forEach((data) => {
  test(`Naviagate and fill data ${data.testName}`, async ({ page }) => {

    await page.goto('/');
    await page.getByRole('link', { name: 'Web inputs' }).click();
    console.log('Current URL:', page.url());
    await expect(page).toHaveURL(url =>
      url.toString().includes('/inputs')
    );
    await page.locator('input[name="input-number"]').fill(data.number);
    await page.locator('input[name="input-text"]').fill(data.text);
    await page.locator('input[name="input-password"]').fill(data.password);
  })
}
test('Log all external domains', async ({ page }) => {
  await page.goto('/')

  page.on('request', request => {
    const url = request.url();

    if (!url.includes('expandtesting.com')) {
      console.log('External request:', url);
    }
  });

  // await page.goto('/');
});

