  
const { sequelize,ConnectDB } = require('..')
const { Comments } = require('./Comments.models')
const {Posts}=require('./Posts.models')
const { User } = require('./User.models')

module.exports={
    ConnectDB,
    sequelize,
    User,
    Posts,
    Comments

}