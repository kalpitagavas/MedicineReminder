const express=require("express");
const router=express.Router();
const {registerUser,getAllUser}=require("../controller/userController")

router.post("/register",registerUser);
router.get("/",getAllUser);

module.exports=router