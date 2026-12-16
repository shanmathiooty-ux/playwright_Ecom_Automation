import { ImapFlow } from "imapflow";
import { simpleParser } from "mailparser";


function sleep(ms : number){
    return new Promise( resolve => setTimeout(resolve, ms))
}

/*
/ ... /	Start and end of the regex, like quotes around a string
\d	Any digit, 0–9
{6}	Exactly 6 of the thing before it, so \d{6} = six digits in a row
\b	A word boundary: the edge of a word, where a digit meets a space, punctuation, or the start/end of the text
*/

export async function emailConnect(sender : string){
//required details to connect
    const emailConnection = new ImapFlow({ 

        host : 'imap.gmail.com',
        port : 993,
        secure : true,
        auth: {
            user : process.env.GMAIL_USERNAME!,
            pass : process.env.GMAIL_APP_PASSWORD!
        },
        logger : false
    });
    //to connect gmail and open inbox
    await emailConnection.connect();
    const lock = await emailConnection.getMailboxLock('INBOX');

    //search from particular sender


    //fetch the newest email
try
 {
    const uids = await emailConnection.search({from: sender},{uid : true})
    if(!uids || uids.length === 0){

        throw new Error ("No email is found from this sender")
    }

const latestUid = uids[uids.length-1];

const message = await emailConnection.fetchOne(String(latestUid), {source: true}, {uid : true})

   // const message = await emailConnection.fetchOne('*', {source: true}); //* - latest mail

    if(!message || !message.source){
        throw new Error(" Cannot read the Email")
    }

//convert email into readbale parts
const parse = await simpleParser(message.source)

return {
    subject : parse.subject ?? '',
    text : parse.text ?? '',
    date : parse.date
};
 }
finally {
 // Always clean up
lock.release();
 await emailConnection.logout();
}
}

export function codeverification(text: string) : string {

     const match = text.match(/\b\d{6}\b/);
     if(!match){
        throw new Error ('No code found')
     }

     return match[0];
}

export async function waitforcode(sender : string , coderequestat : Date, timeoutMs : number  = 60000):Promise<string> {
    const endtime = Date.now() + timeoutMs;

  let lastError = '';
  while(Date.now() < endtime) {
    try {
    const email = await emailConnect(sender);
if (email.date && email.date.getTime() >= coderequestat.getTime() - 5000 ){
return codeverification('email subject' + ' ' + email.text);
}
lastError = 'Only older emails found';
    }
catch(error){
    lastError = String(error);
}
await sleep(50000);
  }
  throw new Error(`No new email from ${sender} within $(timeoutMs / 1000). Error : ${lastError}`)
}