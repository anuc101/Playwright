import {test,expect} from '@playwright/test'
import {LoginPage} from '../Pages/loginpage'
import {InventoryPage} from '../Pages/inventorypage'

test('Inventory page test',async({page})=>{

    const loginpage = new LoginPage(page)
    await loginpage.goto()
    await loginpage.login("standard_user","secret_sauce")
    await loginpage.clickloginButton()
    const inventorypage = new InventoryPage(page)
    await inventorypage.clickproduct1()
    expect(inventorypage.shoppingCart).toHaveText("1")

})