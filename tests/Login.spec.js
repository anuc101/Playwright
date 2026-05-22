import{test,expect} from '@playwright/test'

test.beforeEach('launching browser in playwright',async({page})=>{
    await page.goto("https://www.saucedemo.com/")

})

const validData=require('../Utils/TestDataCredentials.json') //if it is from the same foder, just one dot(./). If it is from another folder, then double dot(../)

test.only("Login with valid credentials",async({page})=>{
    const usernameValue=validData.username
    const passwordValue=validData.password
    await page.goto("https://www.saucedemo.com/")
    const username = page.locator("//input[@id='user-name']")
    await username.fill(usernameValue)
    const pwd= page .locator("//input[@id='password']")
    await pwd.fill(passwordValue)
    const loginButton = page.locator("//input[@id='login-button']")
    await loginButton.click()
    await expect(page.locator("//div[text()='Swag Labs']")).toHaveText("Swag Labs")
})

test("Login with invalid credentials",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const username = page.locator("//input[@id='user-name']")
    await username.fill("normal_user")
    const pwd= page .locator("//input[@id='password']")
    await pwd.fill("secret_sauce")
    const loginButton = page.locator("//input[@id='login-button']")
    await loginButton.click()
    await expect(page.locator("//h3[@data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service")

})