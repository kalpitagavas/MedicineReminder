const mongoose=require("mongoose")
const medicineSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    name: { type: String, required: true },
    dosage:{type:String},
    time:{type:String,required:true},
    taken:{type:Boolean,default:false}
},{timestamps:true})

const Medicine = mongoose.model('Medicine', medicineSchema);
module.exports = Medicine;