import express from 'express';
import Enquiry from '../models/Enquiry.js';
const router=express.Router();
router.post('/',async(req,res)=>{try{const {name,email,subject,message}=req.body;if(!name||!email||!message)return res.status(400).json({message:'Name, email and message are required'});const enquiry=await Enquiry.create({name,email,subject,message});res.status(201).json({message:'Thank you. Your message has been received.',id:enquiry._id});}catch(e){res.status(500).json({message:'Unable to submit your message'});}});
export default router;
