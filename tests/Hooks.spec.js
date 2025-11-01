import {test, expect} from '@playwright/test'

let page;

test.beforeAll(async({browser})=>{
    console.log("Before all method");
    page=await browser.newPage();
    //open the site
    await page.goto('https://www.saucedemo.com/');
    //const pageTitle= page.title();
    console.log('Page title ',page.title());
    //enter user id and password
    await page.fill('#user-name','standard_user')
    await page.fill('#password','secret_sauce')
    //click on login
    await page.click('#login-button')

});
test.afterAll(async()=>{
    console.log("after all method");
    await page.close()
})

test('Home Page Test',async()=>{
    // verify the login
    console.log("Inside Home page method");
    const loginTitle=await page.locator("//div[text()='Swag Labs']")
    await expect(loginTitle).toBeVisible();
})
    
test('Add Product Add to Cart Test',async({page})=>{
    // print the product list 
    console.log("Inside Add to cart method");
    const products= await page.$$("//div[@class='inventory_list']/div//a/div")
    for(const product  of products){
        const product_name=await product.textContent();
        console.log("Product name ",product_name)
    }
});


