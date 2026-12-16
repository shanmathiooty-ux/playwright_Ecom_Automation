const {expect} = require('@playwright/test');

class cart{

    constructor(page)
    {
        this.page = page;
        this.cartbutton = this.page.locator('[data-test="shopping-cart-badge"]');
        this.cartitem = this.page.locator('.cart_item');
    }

    async navigatetocart(productname)
    {
        await this.cartbutton.click();
        await expect(this.page.locator('.inventory_item_name').filter({hasText: productname})).toBeVisible();
      
        //await inventory.productprice();
    }
    async cartitemprice(productname)
    {
    const cartprice = await this.cartitem.filter({hasText: productname}).locator('.inventory_item_price').textContent();
    console.log(cartprice);
    return cartprice;
    }
}
module.exports = {cart};