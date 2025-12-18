import mongoose from "mongoose";
import validator from "validator"
const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("enter valid credentials")
            }
        }
    },
    age:{
        type:Number
    },
    password:{
        type:String,
        required:true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("enter valid credentials");
            }
        }
    }
},{timestamps:true})

const User= mongoose.model("User",userSchema);

export default User;