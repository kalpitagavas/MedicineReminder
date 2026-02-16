const express=require("express")
const router=express.Router()
const {getMedicineByUser,addMedicine}=require("../controller/medicineController")

router.post("/add",addMedicine);
router.get("/user/:userId",getMedicineByUser)

module.exports=router