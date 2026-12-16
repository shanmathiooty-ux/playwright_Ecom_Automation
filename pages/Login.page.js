const { basepage } = require("./basepage");

class Login extends basepage
{
    constructor(page)
    {
        super(page);
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginbutton = page.getByRole('button', {name :"Login"})
    }

    async login(username, password,url)
    {
        //await this.goto(url);
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click();
    }
}
module.exports = {Login};