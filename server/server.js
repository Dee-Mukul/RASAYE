import express from 'express';import mongoose from 'mongoose';import cors from 'cors';import dotenv from 'dotenv';
import productRoutes from './routes/productRoutes.js';import enquiryRoutes from './routes/enquiryRoutes.js';
dotenv.config();const app=express();app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok',brand:'RASAYE'}));app.use('/api/products',productRoutes);app.use('/api/enquiries',enquiryRoutes);
const PORT=process.env.PORT||5000;mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/rasaye').then(()=>{console.log('MongoDB connected');app.listen(PORT,()=>console.log(`RASAYE API running on ${PORT}`));}).catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
