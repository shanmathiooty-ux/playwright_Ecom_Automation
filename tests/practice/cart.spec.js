// const {test} = require('@playwright/test');
// const {Login} = require('../pages/Login.page');
// const {inventory} = require('../pages/inventory.page');
// const {cart} = require('../pages/cart.page');
const {test,expect} = require('../fixtures/index');

// test.beforeEach(async ({page}) =>
// {
// await page.goto('https://www.saucedemo.com');
// const loginpage = new Login(page);
// await loginpage.login('standard_user','secret_sauce');

// })

test('Verify cart page', async({Inventorypage,cartverification})=>
{
const pdtprice = await Inventorypage.productprice(pdtname);
await cartverification.navigatetocart('Sauce Labs Backpack')
const cartitemprice = await cartverification.cartitemprice(pdtname);
await expect(cartitemprice).toBe(pdtprice);
})
