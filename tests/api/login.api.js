class loginapi
{
    constructor(request)
    {
       this.request = request;

}
async loginuser(username,password)
{
    const loginresponse = await this.request.post(`/login`,{

data : {
    username: username,
    password: password
}
})
return loginresponse
}
} 
module.exports = {loginapi};
