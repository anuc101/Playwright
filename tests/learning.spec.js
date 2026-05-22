import {test,expect} from '@playwright/test'

test('Learnig for review',async({page})=>{
    await page.goto("https://www.livsee.com/")
    const login = await page.locator("//a[text()='Login']")
    await login.click()
})