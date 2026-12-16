import { randomUUID } from "crypto";

function dynamicdata()
{
const randomemail = Date.now();
//const email = `shanmathi${random}@m.com`;
return randomemail;
}
//in case of object
function mathrandom() // returns random numbers in decimal from 0 to 1
{
    const random = Math.random();
    const name = `sha${random}`;
    return name;
}
function mathfloorrandom(password) // remove decimal from the generated data
{
    const random = Math.floor(Math.random() *10000);
    const password = `Qwerty${random}`;
    return password;
}
function cryptorandom()
{
    const randomcrypto = randomUUID();
    return randomcrypto
}

//to send complete object
function setone()
{
    const email =  dynamicdata();
    const Password = mathfloorrandom();
    const paymentId = cryptorandom(); 
    return {email,Password,paymentId};
    
}

//dynamic datasets
function diffdataset(count)
{
const payments = [];
for(let i=0;i<count;i++)
{
    payments.push(setone());// semds the loop[ output to an array
}
return payments;
}
module.exports = {dynamicdata,mathrandom,mathfloorrandom,cryptorandom,diffdataset,setone};
