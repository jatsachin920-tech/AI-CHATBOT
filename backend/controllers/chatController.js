const {GoogleGenAI}=require("@google/genai");
require('dotenv').config();   

 const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

 const handleChatMessage=async(req,res)=>{
    try{
      const{message}=req.body;
      if(!message){
        return res.status(400).json({error:"message is required"});
      }
     
      const response=await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:message,
      })
      return res.status(200).json({reply:response.text});

    }catch(err){
       console.error("Gemini API Error:",err);
       return res.status(500).json({error:"Internal Server Error"});
    }
}

module.exports=handleChatMessage;