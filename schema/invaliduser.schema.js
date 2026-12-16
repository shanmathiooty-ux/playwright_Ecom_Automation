const invaliduser = 
{
    type: 'object',
    properties:
    {
        id:
        {
            type: 'number'
        },
        errormessage:
        {
            type: 'string'
        }

    },
    required:
    [
        'id',
        'errormessage'
    ]
}
module.exports = {invaliduser};