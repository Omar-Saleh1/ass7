const { Posts, User, sequelize, Comments} = require("../../db/models")

const createPost = async (postData) => {
 const post = new Posts(postData)
 const savePost = await post.save()
 if(savePost === null){
    throw {message:"Post not created",case:500}
 }
 return savePost
}
const deletePost = async (id) =>{
    const post = await Posts.destroy({where:{id}})
    if (post === 0) {
        throw {message:"Post not Deleted",case:404}
    }
    return post
}
const getPostById = async () => {


    const posts = await Posts.findAll({
      attributes: ["id", "title"], // post fields
      include: [
        {
          model: User,
          attributes: ["id", "name"], // user fields
        },
        {
          model: Comments,
          attributes: ["id", "content"], // comment fields
        },
      ],

      
    });
    
    if (posts.length === 0) {
        throw {message:"No posts found",case:404}
    }
    return posts
}
const getAllPosts = async () => {
  const postCount = await Posts.findAll({
    attributes: [
      "id",
      "title",
      [sequelize.fn("COUNT", sequelize.col("Comments.id")), "CommentCount"]
    ],
    include: [
      {
        model: Comments,
        attributes: [] 
      }
    ],
    group: ["Posts.id"] 
  });

  if (!postCount || postCount.length === 0) {
    throw new Error("No posts found");
  }

  return postCount;
};
module.exports = {createPost,deletePost,getPostById,getAllPosts}