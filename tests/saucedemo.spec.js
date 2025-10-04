const {test,expect} = require ('@playwright/test');

test('Sauce Demo', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    // const pageTitle= page.title();
    console.log('Page title ',page.title());

    await expect(page).toHaveTitle('Swag Labs');

    await page.close();
})