import { Given,When,Then } from "@cucumber/cucumber";
import { chromium} from "@playwright/test";
import  assert from 'assert'
import { TIMEOUT } from "dns";
let browser
let page

Given('user is on login page', async function() {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://www.saucedemo.com/', { timeout: 5000 })
})
When('user enter valid username {string} and password {string}',async function(username,password){
    await page.fill("//input[@id='user-name']",username)
    await page.fill('#password',password)
    await page.click('#login-button') 
})
When('user enter invalid username {string} and password {string}',async function(username,password){
    await page.fill("//input[@id='user-name']",username)
    await page.fill('#password',password)
    //await page.click('#login-button') 
})
Then('user should be navigated to inventory page',async function(){
    await page.waitForSelector('.inventory_list')  
    const title=await page.title() 
    assert.ok(title.includes('Swag Labs'))
    await browser.close()
    //const URL = await page.url()
    //assert.ok(url.includes(current url of the page))
})
Then ('user should get error message',async function(){
    const error=await page.locator('[data-test="error"]').textContent()
    assert.ok(error.includes('Username and password do not match'))
    await browser.close()
})