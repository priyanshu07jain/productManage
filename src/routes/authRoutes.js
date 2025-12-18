import express from "express";
import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
const userAuthRouter=express.Router();

userAuthRouter.post("/signup",async (req,res)=>{
    try{
        const {firstName,lastName,emailId,age,password}=req.body;
        const hashPassword=await bcrypt.hash(password,10);
        const user=new User({
            firstName,
            lastName,
            emailId,
            age,
            password:hashPassword
        });
        const data= await user.save();
        res.status(200).json({message:"User authenticated successfully",user});
    }
    catch(err){
        res.status(400).json({message:"Internal server error",err});
    }
})
userAuthRouter.post("/login",async (req,res)=>{
    try{
        const {emailId,password}=req.body;
        const user= await User.findOne({emailId});
        if(!user){
            throw new Error("invalid credentials");
        }
        const hashPassword=await bcrypt.compare(password,user.password);
        if(!hashPassword){
            throw new Error("invalid credentials");
        }
        const token=await jwt.sign({_id:user._id},process.env.JWT_CODE,{expiresIn:"7d"});
        res.cookie("token",token);
        res.status(200).json({message:"User loggedin successfully"});
    }
    catch(err){
        res.status(500).json({message:"Internal server error",err});
    }
})
userAuthRouter.post("/logout",async(req,res)=>{
    try{
        res.cookie("token",null,{ expires:new Date(Date.now())});
       res.status(200).json({message:"user has logout"});
    }
    catch(err){
        res.status(400).json({message:"Error"+err});
    }
})
export default userAuthRouter;