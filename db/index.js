const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('blod_db','root','',{
    dialect:"mysql",
    host:"localhost",
    port:3306
})
function ConnectDB() {
    sequelize.authenticate().then(() => {
    console.log("Connection has been established successfully.");
})

}
module.exports={ConnectDB,sequelize}