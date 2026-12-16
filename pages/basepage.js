class basepage
{
    constructor(page)
        { 
            this.page = page;

        }                                  
        async goto(url)
        {
            await this.page.goto(url);
        }
        async reload()
        {
            await this.page.reload();
        }
    
}
module.exports = {basepage};