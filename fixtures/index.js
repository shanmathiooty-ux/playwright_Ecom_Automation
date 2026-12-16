const {test: base, expect} = require('@playwright/test');
const {Login} = require('../pages/Login.page');
const { inventory } = require('../pages/inventory.page');
const {cart} = require('../pages/cart.page');
const {loginapi} = require('../tests/api/login.api');
const { userapi } = require('../tests/api/user.api');

exports.test = base.extend({
loginpage: async({page},use) =>
{
const loginpage = new Login(page);
await loginpage.goto('https://www.saucedemo.com');
await use(loginpage);
},

//Inventorypage: async({loginpage}, use) =>
    Inventorypage: async({page}, use) =>
{
    //await loginpage.login('standard_user','secret_sauce');
    //const Inventorypage = new inventory(loginpage.page);
    const Inventorypage = new inventory(page);
    await use(Inventorypage);
},
cartverification: async({Inventorypage}, use) =>
{
    const cartverification = new cart(Inventorypage.page);
    await Inventorypage.addtocart('Sauce Labs Backpack');
    await use(cartverification);
},

apicontext: async({playwright},use) =>
{
    const apicontext = await playwright.request.newContext(
                {baseURL: process.env.BASE_URL,
                    extraHTTPHeaders:
                    {
                    'Accept': 'application/json',
                    }

});
await use(apicontext);
await apicontext.dispose();
},
                    
apiauthtoken: async({playwright}, use) =>
{
    const logincontext = await playwright.request.newContext(
        {baseURL: process.env.BASE_URL,
});
const Logapi = new loginapi(logincontext);
const logintoken = await Logapi.loginuser(
    process.env.USERNAME,
    process.env.PASSWORD
);
const loginjson = await logintoken.json();
const token = loginjson.token;
await use(token);
await logincontext.dispose();
},

apiauth: async({playwright,apiauthtoken},use) =>
{
const apiauth = await playwright.request.newContext({
      baseURL: process.env.BASE_URL,
            extraHTTPHeaders: {
                'Accept': 'application/json',
                'Authorization' : `Bearer ${apiauthtoken}`
            } 
                  
});
 await use(apiauth);
 await apiauth.dispose();
}
});
exports.expect= expect;