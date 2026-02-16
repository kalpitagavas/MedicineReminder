const mongoose=require("mongoose");
const userSchema=mongoose.Schema({
    name:{type:String,unique:true},
    role:{type:String,enum:['admin','user'],default:'user'},
    relation:{type:String},
    deviceId:{type:String},
    // SCHEDULING: When does node-cron trigger? "alarm clock"
  medicineName: { type: String, required: true },
  reminderTime: { type: String, required: true }, // Format "HH:mm"
  // PUSH DATA: How does web-push deliver it?  "delivery truck"
  subscription:{
    endpoint:{type:String},
    keys:{
        p256dh:{type:String},auth:{type:String}
    }
  }
  
},{timestamps:true})
const User= mongoose.model('User',userSchema)
module.exports=User