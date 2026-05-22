import {test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/loginpage'

test('Login page test',async({page})=>{
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("standard_user","secret_sauce")
    await loginpage.clickloginButton()
    //await expect(page.locator("//div[@class='login_logo']")).toHaveText("Swag Labs")
    await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")
    //await expect(page).toHaveTitle('Swag Labs')
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test('Login page test with invalid username',async({page})=>{
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("standard_userr","secret_sauce")
    await loginpage.clickloginButton()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
})

test('Login page test with invalid pwd',async({page})=>{
    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("standard_user","secret_saucee")
    await loginpage.clickloginButton()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")
})

//write inventory page and checkoutpage