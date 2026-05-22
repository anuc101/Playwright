import {test,expect} from '@playwright/test'

test('Dropdown test sample',async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

    const dropdownbyvalue1=await page.locator('#dropdowm-menu-1')
    const dropdownbyvalue2=await page.locator("//select[@id='dropdowm-menu-1']")
    await dropdownbyvalue2.selectOption({value:'python'})
    await dropdownbyvalue2.selectOption({label:'C#'})
    
    await dropdownbyvalue1.selectOption("Python")
    await dropdownbyvalue1.selectOption({index:3})

})


test('Checkbox test',async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

    const checkbox1 = await page.locator("//input[@value='option-1']")
    await checkbox1.click()
    await checkbox1.click()

    const checkbox2 = await page.locator("//input[@value='option-2']")
    await checkbox2.check()
    await checkbox2.uncheck()

    console.log(await checkbox1.isChecked())
})

//radio button
test('Radio button test',async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")

    const radiobutton1 = await page.locator("//input[@value='green']")
    await radiobutton1.click()
})