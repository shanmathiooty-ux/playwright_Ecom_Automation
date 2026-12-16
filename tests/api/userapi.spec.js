const {test,expect} = require('../../fixtures/index');
const { type } = require('node:os');
const { json } = require('node:stream/consumers');
const {userapi} = require('../api/user.api');
const Ajv = require('ajv');
const ajvformat = require('ajv-formats');
const {userschema} = require('../../schema/user.schema');
const {invaliduser} = require('../../schema/invaliduser.schema');
const { array } = require('../../schema/array.schema');
const postData = require('../../testdata/testdata.json');
const testdata = require('../../utils/testdata.utils');
const {setone} = require('../../utils/testdata.utils');


test('User verification', async({request}) =>
{
    const userId = 2;
    const apirequest = new userapi(request);
    const getresponse = await apirequest.getuser(userId);
    //const response = await request.get('https://jsonplaceholder.typicode.com/users/2');
    
    //const response = await request.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const response = await request.get('https://jsonplaceholder.typicode.com/users',
    {
        params: {
            username: 'Bret'
        }, 
 
        headers: 
        {
            'Accept': 'application/json'
        }
    }
);
    expect(getresponse.status()).toBe(200);
    const body = await getresponse.json();
//     expect(body[0].username).toBe('Bret');
    console.log(body.name);

}
)

test('get with query parameters', async({apiauth}) =>
{
const parametertest = new userapi(apiauth);
//const res = await parametertest.getusername('Bret', 2);
const res1 = await parametertest.getuser(2)
expect(res1.status()),toBe(200);
const body = await res.json();
expect(body[0].username).toBe('Bret');
expect(body[0].Id).toBe(2);
})

test('post verification', async({apiauth}) =>
{
    const postdata = {
          title: 'Shanmathi',
        body: 'QA Engineer',
        userId: 1

    };
    const postresponse = new userapi(apiauth);
    const createuser = await postresponse.createdata(postData.user1);
    expect(createuser.status()).toBe(201);
    const postjson = await createuser.json();
    expect(postjson).toMatchObject({title : 'Shanmathi',
        body : 'QA Engineer',
        userId: 1});
    expect(postjson.title).toBe('Shanmathi');
    expect(postjson.body).toBe('QA Engineer');
    const postid = postjson.Id;
    console.log('Generated ID', postid);
    const useridresponse = await postresponse.getpostid(postid);
    expect(useridresponse.status()).toBe(200);
    expect(useridresponse.ok()).toBeTruthy(); //other type of asserting status code
    const getbody = await useridresponse.json();
    expect(getbody.id).toBe(postid);
})

test('API assertions',async({apiauth})=>
{
 const postauth = new userapi(apiauth);
 const createuser = await postauth.createdata(postdata.user1);
 const postresponse= await createuser.json();
 const headers = createuser.headers();
 expect(headers).toHaveProperty('content-type');
 expect(headers ['content-type']).toContain('application/json');
expect(postresponse).toContainEqual({title: 'Shanmathi',
        body: 'QA Engineer',
        userId: 1
})
expect(postresponse.body).toMatch('QA Engineer');
//for checking undefined
expect(postresponse.id).toBeDefined();
//to check if the response should return null
expect(postresponse.title).toBeNull();
expect(typeof(postresponse.id)).toBe('string')
//toverify every element in an array
for (const stuid of postresponse.id) 
    {
        expect(stuid).toHaveProperty('id');
    }
})

test('post put and delete verification', async({apiauth}) =>
{
    const putresponse = new userapi(apiauth);
   const postdata = {
          title: 'Shanmathi',
        body: 'QA Engineer',
        userId: 1

    };
    const updateddata = {
    courseid: 1,
    title: 'Playwright',
    body: 'API Testing',
    userId: 1
};
   const createuser = await putresponse.createdata(postdata);
   const postcreatejson = await createuser.json();
   const postcreateid = postcreatejson.id;
    const putres = await putresponse.updatepostid(updateddata,postcreatejson.id);
    await expect(putres.status()).toBe(200);
    const putjson = await putres.json();
    expect(putjson).toHaveProperty('title');
    expect(putjson).toHaveProperty('courseid',1);
    expect(putjson.title).toBe('Playwright');
    expect(putjson.body).toBe('API Testing');
    const putid = putjson.courseid;
    console.log('Generated ID', putjson.courseid);
    expect(putid).toBe(updateddata.courseid);
    const deleteResponse= await putresponse.deleteId(postcreateid);
    expect(deleteResponse.status()).toBe(200);
})

test('delete verification', async({request}) =>
{
const delresponse = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
expect(delresponse.status()).toBe(200);
})

test('schema validation', async ({apiauth}) =>
{
    const putresponse = new userapi(apiauth);
   const postdata = {
          title: 'Shanmathi',
        body: 'QA Engineer',
        userId: 1

    };
    const createuser = await postresponse.createdata(postdata);
    const createjson = await createuser.json();
    const ajv = new Ajv();
    const validate = ajv.compile(userschema);
    expect(validate).toBeTruthy(); // only validates the json exist not the exact response
    const validresponse = validate(createjson);
    expect(validresponse).toBeTruthy();
    if(!validresponse)
    {
        console.log(validate.errors);

    }
})

test('validate response time',async({apiauth}) =>
{
  const apirequest = new userapi(apiauth);
  const userId = 2;
  const expectedtime = 2000;
  const starttime = Date.now();
  const getresponse = await apirequest.getuser(userId);
  const endtime = Date.now();
  const restime = endtime - starttime;
  console.log(`Response time of get call: ${restime} ms`);
  expect(restime).toBeLessThan(expectedtime);
})

test.only('invalid data', async({apiauth}) =>
{
const userId = 129094;
const apirequest = new userapi(apiauth);
const getresponse = await apirequest.getuser(userId);
const errorresponse = await getresponse.json(); // returns body in json format
//expect(getresponse.status()).toBe(404);
//console.log(errorresponse.message);
const ajv = new Ajv();
const validate = ajv.compile(invaliduser);
const validateerror = validate(errorresponse);
expect(validateerror).toBeTruthy();
if(!validateerror)
{
    console.log(validateerror.error);
}
})

test('array validation', async({apiauth}) =>
{
        const postdata = {
        schoolname: 'abc',
        schoolId: 1001,
        students:
        [
            {id: 1,name: 'hello'},{id:2,name: 'world'}

        ]
    };
 const postauth = new userapi(apiauth);
 const createuser = await postauth.createdata(postdata);
 const createjson = await createuser.json();
 const ajv = new Ajv();
 const validate = ajv.compile(array);
 const arraybody = validate(createjson);
expect(arraybody).toBeTruthy();
})

test('invalid schema', async({apiauth}) =>
{
 const postdata = {
        schoolname : 'ABC test',
        schoolId: 1000,
        email: 'abc@gmail.com',
        students: [
            {
                id: 1,
                name: 'abcr14',
                Gender: 'male',
            },
              {
                id: 2,
                name: 'abcr',
                Gender: 'female',
            },
        ]

    };
const postresponse = new userapi(apiauth); 
const createuser = await postresponse.createdata(postdata);
const createjson = await createuser.json();
const ajv = new Ajv();
ajvformat(ajv);
const validate = ajv.compile(array);
const spoterrors = validate(createjson);
expect(spoterrors).toBeFalsy();
})

test('mocking',async({page}) =>
{
await page.route(`/posts/`, async route =>
{
const res = await route.fetch(); //gets the response from backend
const resbody = await res.json();
resbody.payment = 'failed';
await route.fulfill({
body : JSON.stringify(resbody) //converts jsonobject to string
//continue
})
//const postDataset = {name: 'shanmathi', payment: 'initiated'};
const request = route.request.postData(); // as a string
const requestbody = JSON.parse(request); // string into jsonobject
// instead of above two lines , simplest way
//const requestbody = route.request.postDataJSON();
requestbody.payment = 'failed';
await route.continue({postData: JSON.stringify(requestbody)});
}) 
})

test('creating dynamic data from utils', async ({apiauth}) =>
{
  const putresponse = new userapi(apiauth);
  //const createuser = await putresponse.createdata(testdata.setone());
  const postdata = testdata.diffdataset(2);
  for (const data of postdata)
  {
  const createuser = await putresponse.createdata(data);
  const createuserjson = await createuser.json();
  expect(createuser.status()).toBe(200);
  //return createuserjson.email; //in case of particular object

  }
})

  //const createuser = await putresponse.createdata(testdata.setone());
 // const postdataa = testdata.diffdataset(2); // dynamic data
 // for (const dataa of postdataa)// dynamic data
for (const data of postData) //predefined  - from json
  {
test(`parametrisation ${data.name}`, async ({apiauth}) =>
{
  {
  const putresponse = new userapi(apiauth);
  //const createuser = await putresponse.createdata(dataa);
  const createuser = await putresponse.createdata(data); // json

  const createuserjson = await createuser.json();
  expect(createuser.status()).toBe(data.expectedresult);
  //return createuserjson.email; //in case of particular object
  //expect(createuserjson.email).toBe(dataa.email); //dynamic from utils
  expect(createuserjson.email).toBe(data.email); // json

  }
})
}

for (const data of Object.values(postData)) //object.values is to get values in the json object
  {
test(`parametrisation ${data.name}`, async ({apiauth}) =>
{
  {
  const putresponse = new userapi(apiauth);
  //const createuser = await putresponse.createdata(dataa);
  const dynamicdata = setone();
  const finaldata = {...data, ...dynamicdata};
  const createuser = await putresponse.createdata(finaldata); // json

  const createuserjson = await createuser.json();
  expect(createuser.status()).toBe(data.expectedresult);
  //return createuserjson.email; //in case of particular object
  //expect(createuserjson.email).toBe(dataa.email); //dynamic from utils
  expect(createuserjson.email).toBe(data.email); // json

  }
})
  }
