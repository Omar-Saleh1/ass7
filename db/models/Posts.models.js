const { DataTypes } = require("sequelize");
const { sequelize } = require("..");


const Posts = sequelize.define('Posts',{
    id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
    title:{type:DataTypes.STRING,allowNull:false},
    content:{type:DataTypes.TEXT,allowNull:false},
    createdAt:{type:DataTypes.DATE},
    updatedAt:{type:DataTypes.DATE}
})



module.exports={Posts}