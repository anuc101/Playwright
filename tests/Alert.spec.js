import {test,expect} from '@playwright/test'

test('Alert handling in playwright',async({page,context})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog =>{   //to listen the dialog pop up
        expect(dialog.message()).toBe('I am a Javascript alert box!')
        await dialog.accept()
    })
    const clickme = await page.locator("//button[@class = 'btn btn-success']")
    await clickme.click()


})

test('Promt Alert',async({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    page.on('dialog',async dialog =>{   //dialog is an event
       // console.log(dialog.message())
        await dialog.accept('hello')
        //await dialog.dismiss() to cancel the pop up
          
        
    })
    const promtAlert=await page.locator("//button[@class='btn btn-danger']")
    await promtAlert.click()

})