const express=require("express");
const handleChatMessage =require("../controllers/chatController");
const router=express.Router();

router.post("/ask",handleChatMessage);

module.exports=router;