const express=require("express");
const router=express.Router();
const User=require("../models/user");

router.post("/signup",async(req,res)=>{
  try {
      const{email,password}=req.body;
      const existingUser=await User.findOne({email});
       if(existingUser){  
         return res.status(400).json({ message: "Email already registered!" });
       }
      const newUser= new User(req.body)
      await newUser.save();
      res.status(201).json({ message: "User Signup Successfully" });
    } catch(err) {
      console.log(err);
      res.status(500).json({message:"server error",error:err});
    }
})

router.post("/signin",async(req,res)=>{
    try {
        
   const {email,password}=req.body;
   const existingUser=await User.findOne({email: email.trim()});
   if(!existingUser){
     return res.status(404).json({message:"Email not registered!"})
   }
   if (existingUser.password!=password) {
            return res.status(400).json({ message: "Wrong Password!" });
        }
    res.status(200).json({status: "Success",message:"LoggedIn Succesfully!"})
   
  } catch (err) {
      res.status(500).json({ message: "Server Error" });    
    }
})

module.exports =router;