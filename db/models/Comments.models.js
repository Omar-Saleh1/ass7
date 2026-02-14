const { DataTypes } = require("sequelize");
const { sequelize } = require("..");


const Comments = sequelize.define('Comments',{
    id:{type:DataTypes.INTEGER,autoIncrement:true,primaryKey:true},
    content:{type:DataTypes.TEXT,allowNull:false},
   
    createdAt:{type:DataTypes.DATE},
    updatedAt:{type:DataTypes.DATE}
})

module.exports={Comments}