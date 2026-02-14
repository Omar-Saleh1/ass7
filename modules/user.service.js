const { User } = require("../db/models")


 const IsUserExist = async (conndition) => {
    const user = await User.findOne({where:conndition})
   if(!user){
      throw {message:"User not Found",case:404}
      
   }
   return user
 }
 const createUser = async (userData)=>{


const creatUser = await User.create(userData)
  return createUser
 }
 const updatUser = async (newData,condation)=>{
 
     const [affectedCountUser] = await User.update(newData,{where:condation})
  
      if (affectedCountUser === 0) {
       throw {message:"User not Updated",case:404}
      }
     
 }
 const deleteUser = async (condition)=>{
    const deleteUserResult = await User.destroy({where:condition})
    if(deleteUserResult === 0){
        throw {message:"User not Deleted",case:404}
    }
    
 }
 const getSpecificUser = async (email)=>{
   const user = await User.findOne({where:{email}})

   if (!user) {
      throw {message:"User not Found",case:404}
      
   }
   return user

 }
 const getUserById = async (id)=>{
   const user = await User.findByPk(id)
   if (!user) {
      throw {message:"User not Found",case:404}
   }
   return user
 }
 const restoreUser = async (id)=>{
   const restoreUserResulte = await User.restore({where:{id}})
   if (restoreUserResulte === 0){
      throw {message:"User Not Restored",case:404}
   }
 }
 module.exports ={IsUserExist,createUser,updatUser,deleteUser,getSpecificUser,getUserById,restoreUser}