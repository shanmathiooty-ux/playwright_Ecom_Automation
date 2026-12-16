const {test} = require('@playwright/test');

test('authemtication', async({page}) =>
{
        await page.goto('https://www.saucedemo.com');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', {name :"Login"}).click();
        const loginjson = await page.context().storageState({path: 'playwright/.auth/loginuser.json'});
        console.log(loginjson);
})

