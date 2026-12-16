const array = 
{
type : 'object',
properties:
{
schoolname:
{
    type : 'string',
    minLength : 3,
    maxLength : 20
},
email:
{
    type : 'string',
    format : 'email'
},
schoolId:
{
    type : 'number',
    minimum : 1000,
    maximum : 9999
},
students:
{
    type : 'array',
minItems : 1,
maxItems : 5,
items: 
{
type : 'object',

properties:
{
id:
{
    type : 'number'
},
name:
{
    type: 'string',
    pattern : '^[A-Za-z ]+$'
},
Gender:
{
    type : 'string',
    enum : ['Female', 'Male','Other'] // to have specific value
}

},
required:
[
 'id',
 'name',
 'Gender'
]
},
}
},
required:
[
 'schoolname',
 'schoolId',
 'students'
],
additionalProperties: false  // test will fail if new properties are added in the response
}

module.exports = {array};