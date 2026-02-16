const Medicine=require("../models/medicineSchema");

const addMedicine=async(req,res)=>{
    try{
     const medicine=await Medicine.create(req.body);
     res.status(201).json({success:true,data:medicine})
    }
    catch(err){
    res.status(401).json({success:false,error:err.message})
    }
}

const getMedicineByUser=async(req,res)=>{
    try{
     const medicine=await Medicine.find({userId:req.params.userId});
     res.status(200).json({success:true,data:medicine})
    }
    catch(err){
    res.status(401).json({success:false,error:err.message})
    }
}

module.exports={getMedicineByUser,addMedicine}