import express from 'express';
import Product from '../models/Product.js';
const router=express.Router();
router.get('/',async(req,res)=>{try{const {category,search,featured,sort}=req.query;const q={inStock:true};if(category&&category!=='All')q.category=category;if(featured==='true')q.featured=true;if(search)q.name={$regex:search,$options:'i'};let query=Product.find(q);if(sort==='price-low')query=query.sort({price:1});if(sort==='price-high')query=query.sort({price:-1});if(sort==='newest')query=query.sort({createdAt:-1});res.json(await query);}catch(e){res.status(500).json({message:'Could not load products'});}});
router.get('/:id',async(req,res)=>{try{const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:'Product not found'});res.json(p);}catch(e){res.status(400).json({message:'Invalid product id'});}});
export default router;
