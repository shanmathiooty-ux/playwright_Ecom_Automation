const {test,expect} = require('@playwright/test');
const { TIMEOUT } = require('node:dns');

test.beforeEach(async({page})=>
{
await page.goto('https://www.saucedemo.com');
await page.getByPlaceholder('Username').fill("standard_user");
await page.getByPlaceholder("Password").fill("secret_sauce");
await page.getByRole('button', {name :"Login"}).click();
})

test('Adding products to cart', async({page}) =>
{
let price;
let cartprice;
await page.goto(`${process.env.Domain_url}/inventory.html`);
price = await page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"}).locator('.inventory_item_price').textContent();
console.log(price);
await page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"}).getByRole('button', {name: "Add to cart"}).click();
const cartcount = await page.locator('[data-test = "shopping-cart-badge"]').count();
console.log(cartcount);
await page.locator('[data-test = "shopping-cart-badge"]').click();
await expect(page.locator('.inventory_item_name').filter({hasText: "Sauce Labs Backpack"})).toBeVisible();
cartprice = await page.locator('.cart_item').filter({hasText: "Sauce Labs Backpack"}).locator('.inventory_item_price').textContent();
console.log(cartprice);
await expect(cartprice).toEqual(price);
})

test.skip('Inventory page Assertions', async({page})=>
{
await expect(page.locator('[data-test = "title"]')).toHaveText("Products");
const desc = page.locator('.inventory_item_description').filter({hasText: "Sauce Labs Backpack"});
await expect(desc).toContainText("carry.allTheThings()");
})

test.skip('login page asserssion', async({page})=>
{
    const email = "standard_user";
    const password = "secret_sauce";
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(email);
    await expect(page.getByPlaceholder('Username')).toHaveValue(email);
    await expect(page.getByPlaceholder('Username')).toHaveAttribute('placeholder','Username'); //&& is not allowed
    await page.getByPlaceholder("Password").fill(password);
    await expect(page.getByPlaceholder('Password')).toHaveValue(password);
    await expect(page.getByPlaceholder('Password')).toHaveAttribute('placeholder','Password');
})

test.skip('Error Validation',async({page})=>
{
    const loginButton = page.getByRole('button', {name :"Login"});
    await page.goto('https://www.saucedemo.com');
    await loginButton.click();
    const loginError = page.locator('[data-test="error"]');
    const errorMsg = loginError.textContent();
    await expect(loginError).toBeVisible();
    await expect(errorMsg).toHaveText("Epic sadface: Username is required");
    await expect(loginbutton).toBeEnabled();
})

test.skip('Assertion exercise',async({page})=>
{
await page.goto('https://demoqa.com/checkbox');
const checkbox =  page.locator('[role="checkbox"]');
await checkbox.check();
await expect(checkbox)
})

test.skip('To find the count in inventory and cart page',async({page}) =>
{
const pdtcount = await page.locator('.inventory_item').count();
console.log("Product count is" , pdtcount);
await expect(page.locator('.inventory_item')).toHaveCount(6);
//await page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"}).getByRole('button', {name: "Add to cart"}).click()
}
)
test.skip('Tohaveurl asserssion exercise', async({page}) =>
{
test.setTimeout(50000);
await page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"}).getByRole('button', {name: "Add to cart"}).click();
await page.locator('.inventory_item').filter({hasText: "Sauce Labs Bike Light"}).getByRole('button', {name: "Add to cart"}).click();
await page.locator('.shopping_cart_link').click();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
await page.getByRole('button', {name:"Continue Shopping"}).click();
await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
}
)

test.skip('tohavetitle asserssion exercise', async({page}) =>
{
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
await expect(page).toHaveTitle('Swag Labs');
await expect(page.locator('.inventory_item').filter({hasText: "Sauce Labs Bike Light"})).toBeVisible();
})

