import{test,expect} from '@playwright/test' //to use assertions and to run tests in playwright ,offical test runner of playwright
test('Browser Context Playwright Test',async({browser})=>{  //test case , title can vary
const context=await browser.newContext() //to launch browser 
const page=await context.newPage()   //to view/open the tab visible
await page.goto("https://selenium.qabible.in/")  //to pass the URL
})

test.only('Page Playwright Test',async({page})=>{
    await page.goto("https://selenium.qabible.in/")
    const title=await page.title()
    console.log(title)
    await expect(page).toHaveTitle("Obsqura Testing")
})


