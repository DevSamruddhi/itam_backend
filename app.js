const express= require('express');
const connectDB=require('./src/config/db.js');
const dotenv=require('dotenv');
const cors=require('cors');

dotenv.config();
connectDB();
 const app=express();
app.use(cors());
app.use(express.json());

module.exports=app;