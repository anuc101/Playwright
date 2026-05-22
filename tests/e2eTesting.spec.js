import {test,expect} from '@playwright/test'

test("Integration test",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    const username = page.locator("//input[@id='user-name']")
    await username.fill("standard_user")
    const pwd= page .locator("//input[@id='password']")
    await pwd.fill("secret_sauce")
    const loginButton = page.locator("//input[@id='login-button']")
    await loginButton.click()
    await page.locator("#add-to-cart-sauce-labs-bike-light").click()
    await page.locator("//a[@data-test='shopping-cart-link']").click()
    await page.locator("//button[@id='checkout']").click()
    await page.locator('#first-name').fill("Anu")
    await page.locator('#last-name').waitFor({ state: 'visible' })
    await page.locator('#last-name').fill("cs")
    await page.locator('#postal-code').fill("695005")
    await page.locator("//input[@id='continue']").click()


})