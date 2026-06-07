const express=require("express");
const mongoose = require('mongoose');
const app=express();
app.use(express.json());
const userRoutes=require("./routes/userRoutes")
require('dotenv').config();
const chatRoutes=require("./routes/chatRoutes");
const cors=require("cors");

app.use(cors());
const port=process.env.PORT||8080;


const DB_URL = process.env.ATLASDB_URL;
mongoose.connect(DB_URL)
  .then(() => console.log("MongoDB Connected Successfully! ✅"))
  .catch((err)=>console.log("Connection Error: ❌", err));

  app.use("/users",userRoutes);
  app.use("/chat",chatRoutes);

  app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
  })

