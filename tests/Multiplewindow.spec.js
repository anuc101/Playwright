import {test,expect} from '@playwright/test'

test('Multiple windows',async({page,context})=>{
     await page.goto("https://demo.guru99.com/popup.php")
    const popup = context.waitForEvent('page') //wait for new page to open
    const linkTest = await page.locator("//a[text()='Click Here']")
    await linkTest.click()
    const childpage = await popup
    await childpage.waitForLoadState() //wait till the page is fully loaded before interacting
    const emailid = childpage.locator("//input[@name='emailid']")

    await emailid.fill("ashna@gmail.com")
    const submitButton = await childpage.locator("//input[@name='btnLogin']")
    await submitButton.click()
})