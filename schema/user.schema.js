const userschema = {
type : 'Object',
properties:
{
   id: 
   {
    type: 'number'
   },
   email:
   {
    type: 'string'
   }
},
required:
[
    'id',
    'email'
]
};

module.exports = {userschema};