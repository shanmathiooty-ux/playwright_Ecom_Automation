class userapi
{
    constructor(apiauth)
    {
        this.apiauth=apiauth;
    }
    async getuser(userId)
    {
        const response = await this.apiauth.get(`/users/${userId}`)
        return response;
    }

    async getusername(username,userID)
    {
        const paramresponse = await this.apiauth.get(`/users/`,
        {
        params: {
            username: username,
            Id:userID
        }

    });
     return paramresponse;
    }

    async createdata(postdata)
    {
         const postresponse = await this.apiauth.post(`/posts`, 
                {
                    data : postdata
                }
            );
            return postresponse;

    }

    async getpostid(postId)
    {
        const postidresponse = await this.apiauth.get(`/posts/${postId}`);
        return postidresponse;
    }

    async updatepostid(updateddata,id)
    {
        const putresponse = await this.apiauth.put(`/posts/${id}`, 
                {
                    data : updateddata       
                }
            );
            return putresponse;
    }

       async deleteId(id)
    {
        const deleteresponse = await this.apiauth.delete(`/posts/${id}`, 
                {
                    data : updateddata       
                }
            );
            return deleteresponse;
    }
   
}
module.exports = {userapi};