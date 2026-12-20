import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  name:{type:String,required:true}, slug:{type:String,unique:true}, category:{type:String,enum:['For Him','For Her','Unisex','Attar'],default:'Unisex'},
  description:String, notes:{top:[String],heart:[String],base:[String]}, price:{type:Number,required:true}, compareAt:Number, size:{type:String,default:'100 ml'}, image:String, badge:String, featured:{type:Boolean,default:false}, inStock:{type:Boolean,default:true}
},{timestamps:true});
export default mongoose.model('Product',productSchema);
