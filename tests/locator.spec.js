import {test,expect} from '@playwright/test'
test ('locator', async({page})=>{

    //open the site
    await page.goto('https://www.saucedemo.com/');
    const pageTitle= page.title();
    console.log('Page title ',pageTitle);

    //enter user id and password
    await page.fill('#user-name','standard_user')
    await page.fill('#password','secret_sauce')

    //click on login
    await page.click('#login-button')

    // verify the login
    const loginTitle=await page.locator("//div[text()='Swag Labs']")
    await expect(loginTitle).toBeVisible();

    // print the product list 
    const products= await page.$$("//div[@class='inventory_list']/div//a/div")
    for(const product  of products){
        const product_name=await product.textContent();
        console.log(product_name)
    }

    //close site
    await page.close()
    
})