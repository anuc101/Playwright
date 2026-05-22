import {test,expect} from '@playwright/test'

test("Visual Testing",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('saucedemo.png',{threshold:0.02})
})
    //threshold is percentage of pixels that can be difference  between the base line and the current screenshot for the test 
    //in this case it allows 2% difference in pixels

test("Visual Testing 2",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('saucedemo.png',{threshold:0.02})
})