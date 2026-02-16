const express=require("express");
const User=require("../models/userSchema")

const registerUser=async(req,res)=>{
    try{
       const newUser=await User.create(req.body);
       res.status(201).json({success: true, data: newUser})
    }
    catch(err){
       res.status(400).json({success:false,error: err.message})
    }
}

const getAllUser=async(req,res)=>{
    try{
     const Users=await User.find();
     res.status(201).json({success:true,data:Users})
    }
    catch(err){
res.status(400).json({success:false,error: err.message})
    }
}

module.exports={getAllUser,registerUser}