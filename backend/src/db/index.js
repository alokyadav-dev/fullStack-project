import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB= async ()=>{
  try {
   const connectionInstances= await mongoose.connect(`${process.env.MONGODB_URI}/ ${DB_NAME}`) //automatic object return krta hai mongoose
   console.log(`connected..... ${connectionInstances.connection.host}`); //.....host btata hai 
  } catch (error) {
    console.log("Connection Fail..." ,error)
    process.exit(1);
  }
}

export default connectDB;