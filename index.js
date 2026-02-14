const express = require('express')
const { ConnectDB, sequelize } = require('./db');
const { Posts } = require('./db/models/Posts.models');
const { userRouter } = require('./modules/user.controller');
const { User } = require('./db/models');
const { postRouter } = require('./modules/Posts/post.controller');
const { Comments } = require('./db/models/Comments.models');
const { commentsRouter } = require('./modules/comments/comments.controller');

const app = express()

ConnectDB()
User.hasMany(Posts, { foreignKey: "userId" });
Posts.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Comments, { foreignKey: "userId" });
Comments.belongsTo(User, { foreignKey: "userId" });

Posts.hasMany(Comments, { foreignKey: "postId" });
Comments.belongsTo(Posts, { foreignKey: "postId" });

sequelize.sync()

app.use(express.json())
app.use("/users",userRouter)
app.use("/posts",postRouter)
app.use("/comments",commentsRouter)
const PORT =3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})