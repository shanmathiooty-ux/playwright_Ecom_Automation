const { basepage } = require("./basepage");

class inventory extends basepage
{
    constructor(page)
    {
        this.page = page;
        this.title = this.page.locator('[data-test = "title"]');
        this.item = this.page.locator('.inventory_item'); 
        this.shoppingbag = this.page.locator('[data-test ="shopping-cart-badge"]');
    }

async PLPvalidation(headertext,productname,subtext)
{
await expect(this.title).toHaveText(headertext);
const product = this.item.filter({hasText: productname});
const itemdesc = this.item.filter({hasText: 'carry.allTheThings()'});
await expect(itemdesc).toContainText(subtext);
const cartcount = await this.shoppingbag.count();  
console.log(cartcount);
}

async addtocart(productname)
{
 const product = this.item.filter({hasText: productname});
 await product.getByRole('button', {name: "Add to cart"}).click();
}

async productprice(productname)
{
 const price = await this.item.filter({hasText: productname}).locator('.inventory_item_price').textContent();
 return price;
}

async multipleproducts(products)
{
for(const product of products)
{
    await this.addtocart(product);
}
}
}
module.exports = {inventory};
