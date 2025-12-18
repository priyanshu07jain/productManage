import express from "express";
import { useAuth } from "../middlewares/userAuth.js";
import Product from "../models/product.js";
const productRouter=express.Router();



productRouter.post('/product/list',useAuth,async(req,res)=>{
    try{
        const { productTitle,productPrice,productCategory,productDescription}=req.body;
        const product=new Product({
            productTitle,
            productPrice,
            productCategory,
            productDescription
            
        })
        await product.save();
    res.status(200).send("product created succesfully")
    }
    catch(err){
        res.status(400).send("Error",err);
    }
})
productRouter.get('/product/Allproducts',useAuth,async(req,res)=>{
    try{
    const product=await Product.find();
    if(!product){
        throw new Error("no product found");
    }
    res.status(200).json({message:"All products",product});
    }
    catch(err){
        res.status(400).send("Error",err);
    }
})
productRouter.patch('/product/edit/:id',useAuth,async(req,res)=>{
    try{
      const userId=req.params.id;
      const product=await Product.findByIdAndUpdate(userId,req.body);
      if(!req.body){
        throw new Error("nothing to update")
      }
      
    res.status(200).json({message:"edit products"});
    }
    catch(err){
        res.status(400).send("Error"+err);
    }
})
productRouter.delete('/product/remove/:id',useAuth,async(req,res)=>{
    try{
      const userId=req.params.id;
      const product=await Product.findByIdAndDelete(userId,req.body);
      
    res.status(200).json({message:"deleted the product"});
    }
    catch(err){
        res.status(400).send("Error",err);
    }
})

export default productRouter;