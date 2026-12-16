//const {test,expect} = require('@playwright/test');
const {test,expect} = require('../fixtures/index');
//const {Login} = require('../pages/Login.page')

test("Login with valid credentials", async({page,loginpage}) =>
{
 
    await loginpage.login('standard_user','secret_sauce');
    await expect(page.locator('.inventory_list')).toBeVisible();

}
)