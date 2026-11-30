const express=require("express")
const router=express.Router()

const {registerUser,getAllUsers,getUserById}=require("../controller/userController")

router.post("/register",registerUser);
// router.get("/get",getAllUsers);
// router.get("/getone",getUserById);

module.exports=router;