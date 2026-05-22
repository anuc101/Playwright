// by id - 
await page.locator('#attributevalue of id')
// by class - 
await page.locator('.form-control')
// by name
await page.locator('[name="viewport"]')
// by css selector
//combination of id and attribute
await page.locator('button[data-toggle="collapse"]') // syntax tagname[attribute type= "attribute value"]
//by text using Xpath
await page.locator("//button[text()='Show Message']") 
// dynamic Xpath
await page.locator('//button[contains(@id,"button")]')
// by index
await page.locator("(//button[text()='Add to cart'])[4]")
await page.locator("(//input[@type='text'])[3]")