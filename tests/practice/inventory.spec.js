//const {test} = require('@playwright/test');
//const {Login} = require('../pages/Login.page');
//const {inventory} = require('../pages/inventory.page');
const {test} = require('../fixtures/index');

// test.beforeEach(async ({page}) =>
// {
// await page.goto('https://www.saucedemo.com');
// const loginpage = new Login(page);
// await loginpage.login('standard_user','secret_sauce');
// })

test('Validating inventory page', async({Inventorypage}) =>
{
await Inventorypage.PLPvalidation('Products','Sauce Labs Backpack','carry.allTheThings()');
const products = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt'
];
await Inventorypage.multipleproducts(products);
})