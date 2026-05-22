import{test,expect} from '@playwright/test'
/*test('Locator Playwright Test',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const message = page.locator('#single-input-field') //to locate using id
    page.locator('.form-control') // to locate using class attribute
    await message.type("hello") //update to the existing value
    await message.fill("hello world") // clear existing value
    const shwmsg =page.locator("//button[@id='button-one']")
    await shwmsg.click()
})*/

//find show message button , click button
/*test('Locator button Playwright Test',async({page})=>{
    await page.goto("https://selenium.qabible.in/simple-form-demo.php")
    const message = page.locator('#single-input-field')
    await message.type("hello")
    const showmessageButton = page.locator('#button-one') //to locate using id
    await showmessageButton.click()
})*/

test('Special Locator Playwright Test',async({page})=>{
    await page.goto("https://groceryapp.uniqassosiates.com/admin/login")
    const usrname = page.locator("//input[@placeholder='Username']")
    await usrname.fill("admin")
    const pwd = page.locator("//input[@type='password']")
    await pwd.fill("admin")
    const signin = page.locator("//button[@type='submit']")
    await signin.click()
    await page.goto("https://groceryapp.uniqassosiates.com/admin/list-admin")
    await page.getByRole('button',{name:'Active'}).nth(0).click()
    //Text
    await page.getByText('Active').nth(0).click()

})
