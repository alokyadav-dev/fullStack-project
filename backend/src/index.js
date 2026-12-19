import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";
import dotenv from "dotenv";
dotenv.config();
import express from "express";

const app= express();



//======1st and best approach==========
// sara database connection work alg file me yha sirf execution uska 
import connectDB from "./db/index.js";
connectDB() //execute
.then(()=>{
  app.listen(process.env.PORT || 8000, ()=>{
    console.log(`app listening on... ${process.env.PORT}`)
  })
})
.catch((error)=>{
  console.log("ERROR...",error);
});


/*
// database conncetion 1st approach-------------------------

;(async()=>{
  try{
   await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
  // process.env.mongodb_uri location btata hai kis server per kis cluster
    //me data rkha gya hai and and /DB.name bta rha hai kis databse me work krna hai because 1 cluster me bahut database ho skte hai 
    //ye DBName hme database me jakar nhi bnana hota hai process.env.mongodb_uri khud bna deta hai isi naam ka database eg: videotb

    app.on("error",(error)=>{
      console.log("ERRRR: ", error);
      throw error
    });

    app.listen("process.env.PORT",(port)=>{
      console.log("App is listing on port: ",process.env.PORT);
    })
    console.log("connection successful wow.... ", mongoose.connection.name);
  }catch(error){
    console.log("databse connection faild..... ", error);
    //throw error;
  }
  
})(); 
*/
