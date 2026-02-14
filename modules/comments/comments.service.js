const { DATE, Op } = require("sequelize");
const { Comments, User, Posts } = require("../../db/models");

const createComments = async (comments) => {
if (!comments || !Array.isArray(comments) || comments.length === 0) {
    throw new Error ("No comments provided")   
}

const comentsInstances = comments.map(c=>({
    content:c.content,
    userId:c.userID,
    postId:c.postId,
    createdAt: new Date(),
     updatedAt: new Date()

    
    
}))
 const createdComments = await Comments.bulkCreate(comentsInstances)
 return createdComments
};
const updateComments = async (commentId, userId, content) => {
  
  const [affectedCount] = await Comments.update({ content }, { where: { id: commentId, userId } } );

  if (affectedCount === 0) {
    throw { message: "Comment not found or you are not the owner", case: 404 };
  }

  const updatedComment = await Comments.findByPk(commentId);
  return updatedComment;
};

const findOrCreateComment = async ({ postId, userId, content }) => {
  const [comment, created] = await Comments.findOrCreate({
    where: { postId, userId, content },
    defaults: { postId, userId, content, createdAt: new Date(), updatedAt: new Date() },
  });
  return { comment, created };
};
const getCommentById = async (id) => {

  const comment = await Comments.findByPk(id, {
    attributes: ["id", "content", "createdAt"],
    include: [
      {
        model: User,
        attributes: ["id", "name", "email"]
      },
      {
        model: Posts,
        attributes: ["id", "title"]
      }
    ]
  });

  if (!comment) {
    throw new Error("Comment not found");
  }

  return comment;
};

const commentSeacrh = async (word) =>{
  const conditions = {
    [Op.or]:[
      {content:{[Op.like]:`%${word}%`}}
    ]
  }
  const comments = await Comments.findAll({where:conditions})

  const commentsCount = await Comments.count({
    where: conditions
  });

  return { comments, commentsCount };

  if (!comments || comments.length === 0){
    throw new Error("No Comments Found")

  }
}

const getNewestComments = async (postId) => {

  const comments = await Comments.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]], 
    limit: 3
  });

  return comments;
};
module.exports = { createComments ,updateComments ,findOrCreateComment,getCommentById,commentSeacrh,getNewestComments };
