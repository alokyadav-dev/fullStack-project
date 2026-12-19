import express from express
import cors from cors

import cookieParser from cookieParser

const app= express();

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  Credential:true
}))

//some configuration

app.use(express.JSON({limit:"16kb"}));
app.use(express.urlencoded({extends: true, limit:"16kb"}));

//this is public data store ke liye

app.use(express.static("public"));

export {app};