const mongoose=require("mongoose");

const logSchema=new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,ref: 'User',
  },
  medicineId:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,ref: 'Medicine',
  },
  status:{
    type:String,
    enum:["missed","taken","snoozed"],
    default:'missed'
  },
  dosageTime:{
    type:String,// The time it was supposed to be taken (e.g., "08:00")
    required:true
  },
  actualTime:{
    type: Date,
   default: Date.now
  }
},{timestamps:true})
const Log=mongoose.model('Log',logSchema)
module.exports=Log