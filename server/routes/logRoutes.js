const express=require("express")
const router=express.Router()
const logController = require("../controller/logController");


router.post("/", logController.createLog);
router.get("/history/:userId", logController.getUserHistory);

module.exports=router