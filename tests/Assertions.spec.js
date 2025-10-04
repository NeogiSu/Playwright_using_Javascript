const {test,expect}=require('@playwright/test')

test('AssertionsTest',async({page})=>{

    await page.goto('https://www.saucedemo.com/')

    //use toHaveURL
    await expect(page).toHaveURL('https://www.saucedemo.com/')

    //use toHaveTitle
    await expect(page).toHaveTitle('Swag Labs')

    //use toBeVisible
    const login_btn=await page.locator('#login-button')
    await expect(login_btn).toBeVisible()

    //use toBeEnable
    await expect(login_btn).toBeEnabled()

    //use toHaveAttribute
    await expect(login_btn).toHaveAttribute('type','submit')

    //use toHaveText & toContainText
    const login_password=await page.locator("//div[@class='login_password']//h4")
    await expect(login_password).toHaveText('Password for all users:')

    await expect(login_password).toContainText('Password')

    //use toHaveValue
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await expect(page.getByRole('textbox', { name: 'Username' })).toHaveValue('Admin')
    
    //use toHaveValue
    const passField=await page.getByRole('textbox', { name: 'Password' })
    passField.fill('admin123')
    await expect(passField).toHaveValue('admin123')


})