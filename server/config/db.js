const mongoose=require("mongoose");
const connectDB = async()=>{
    try{
     const connect =await mongoose.connect(process.env.MONGO_URI)
     console.log("MongoDB Connected for Family Health");
    }
    catch(err){
        console.log("Error in Connection DB",err.message);
        process.exit(1);
    }
}

module.exports = connectDB;