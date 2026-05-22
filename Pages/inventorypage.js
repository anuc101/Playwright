export class InventoryPage {
    constructor(page){
        this.addproduct1= page.locator("//button[@id='add-to-cart-sauce-labs-backpack']")
        this.shoppingCart = page.locator('.shopping_cart_link')
    }

    async clickproduct1(){
        await this.addproduct1.click()
    }

}
