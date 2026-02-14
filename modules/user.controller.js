const { Router } = require("express");
const { IsUserExist, createUser, updatUser, deleteUser, getSpecificUser, restoreUser, getUserById } = require("./user.service");


const router = Router()
/////////////// 1- SignUp ///////////////
router.post("/",async (req,res,next)=>{
    const {name,email,password,role} =req.body

try {
      const userExists = await IsUserExist({email})
  if(userExists){
    return res.status(400).json({message:"User already exists",case:409,sucsess:false})
  }

const createUserResult = await createUser({name,email,password,role})
  return res.status(201).json({
    message:"User Created Successfully",
    sucsess:true,
    user:createUserResult

  })
} catch (error) {
    return res.status(error.case || 500).json({message:"Internal server error"})
}

})
///////////////////////////////////////////////



//////////////// 2- Update User ///////////////
router.put("/:id",async(req,res,next)=>{
    const {id} = req.params
    const {name,email,password,role} =req.body
    try {
        const updateUserResult = await updatUser({name,email,password,role},{id})

        return res.status(200).json({
            message:"User Update Succcessfully",
            sucsess:true,
            user:updateUserResult
        })
        
    } catch (error) {
        return res.status(error.case || 500).json({message:error.message})
    }
})
///////////////////////////////////////////////


/////////////// 3- Delete User ///////////////
router.delete("/:id",async(req,res,next)=>{
    const {id} = req.params
    try{
        const deleteUserExist = await deleteUser({id})
        return res.status(200).json({
            message:"User Deleted Successfully",
            sucsess:true
        })
    }catch(error){
        return res.status(error.case || 500).json({message:error.message})
    }
})
///////////////////////////////////////////////


//////////////////// 4- Get User By Email ///////////////
router.get("/by-email",async(req,res,next)=>{

    const {email} = req.query
    try {
        const userData = await getSpecificUser(email)
        return res.status(200).json({
            message:"User Found Successfully",
            sucsess:true,
            user:userData
        })
    } catch (error) {
        return res.status(error.case || 500).json({message:error.message})
    }

})
///////////////////////////////////////////////





 /////////////////// 4- Get User By Id ///////////////
router.get("/:id",async(req,res,next)=>{

    const {id} = req.params
    try {
        const userData = await getUserById(id)
        return res.status(200).json({
            message:"User Found Successfully",
            sucsess:true,
            user:userData
        })
    } catch (error) {
        return res.status(error.case || 500).json({message:error.message})
    }
})
///////////////////////////////////////////////




//////////////// 4- Restore User ///////////////
router.patch("/:id",async(req,res,next)=>{
    const {id} = req.params
    try {
     const restoreUserResult = await restoreUser(id)
        return res.status(200).json({
            message:"User Restored Successfully",
            sucsess:true,
            user:restoreUserResult
        })
    } catch (error) {
        return res.status(error.case || 500).json({message:error.message})
    }
})
///////////////////////////////////////////////
module.exports={userRouter:router}