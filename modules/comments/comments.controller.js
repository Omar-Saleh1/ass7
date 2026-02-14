
const { Router } = require("express");
const { createComments, updateComments, creatOrfind, findOrCreateComment, getCommentById, commentSeacrh, getNewestComments } = require("./comments.service");

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { comments } = req.body;

    const createdComments = await createComments(comments)

    return res.status(201).json({
      message: "Comments created successfully",
      success: true,
      comments: createdComments.map(c => c.dataValues)
    });

  } catch (error) {
    console.error(error);
    return res.status(400).json({ 
      message: error.message || "Internal Server Error",
      success: false
    });
  }
});



router.patch("/:commentId", async (req, res) => {
  const { commentId } = req.params;
  const { userId, content } = req.body;

  try {
    if (!userId || !content) {
      return res.status(400).json({
        message: "userId and content are required",
        success: false
      });
    }

    const updatedComment = await updateComments(commentId, userId, content);

    return res.status(200).json({
      message: "Comment updated successfully",
      success: true,
      comment: updatedComment.dataValues
    });

  } catch (error) {
    return res.status(error.case || 500).json({
      message: error.message || "Internal Server Error",
      success: false
    });
  }
});

router.get("/search", async (req, res) => {
  try {
    const { word } = req.query;
    const { comments, commentsCount } = await commentSeacrh(word);
    res.status(200).json({ message: "Comments searched successfully", success:true, comments,commentsCount});
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});





router.get("/newest/:postId", async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await getNewestComments(Number(postId));

    res.status(200).json({
      message: "Newest comments retrieved successfully",
      success: true,
      comments: comments.map(c => c.dataValues)
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false
    });
  }
});









router.post("/find-or-create", async (req, res) => {
  try {
    const { postId, userId, content } = req.body;
    if (!postId || !userId || !content) {
      return res.status(400).json({ message: "Missing required fields", success: false });
    }

    const { comment, created } = await findOrCreateComment({ postId, userId, content });

    res.status(200).json({
      message: created ? "Comment created" : "Comment found",
      success: true,
      comment: comment.dataValues,
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});




router.get("/details/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await getCommentById(Number(id));

    return res.status(200).json({
      message: "Comment retrieved successfully",
      success: true,
      comment
    });

  } catch (error) {
    return res.status(404).json({
      message: error.message || "Internal Server Error",
      success: false
    });
  }
});







module.exports = { commentsRouter: router };

