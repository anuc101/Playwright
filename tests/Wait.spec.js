import{test,expect} from '@playwright/test'
test('Wait in Playwright Test',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    await page.waitForLoadState("networkidle")
})