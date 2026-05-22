# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Inventory.spec.js >> Inventory page test
- Location: tests/Inventory.spec.js:5:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.shopping_cart_link')
Error: expected value must be a string or regular expression
Expected has type:  number
Expected has value: 1

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import {LoginPage} from '../Pages/loginpage'
  3  | import {InventoryPage} from '../Pages/inventorypage'
  4  | 
  5  | test('Inventory page test',async({page})=>{
  6  | 
  7  |     const loginpage = new LoginPage(page)
  8  |     await loginpage.goto()
  9  |     await loginpage.login("standard_user","secret_sauce")
  10 |     await loginpage.clickloginButton()
  11 |     const inventorypage = new InventoryPage(page)
  12 |     await inventorypage.clickproduct1()
> 13 |     expect(inventorypage.shoppingCart).toHaveText(1)
     |                                        ^ Error: expect(locator).toHaveText(expected) failed
  14 | 
  15 | })
```