import { test } from '@playwright/test'
import { emailConnect , codeverification } from '../../utils/gmailHelper'

test('Fetching the code', async({}) => {
const email = await emailConnect('shanmathi.landmark@gmail.com');
const code = codeverification(email.subject + ' ' + email.text)
//console.log(" subject" , email.subject);
console.log("code :" + code);
console.log( " text" , email.text );
})