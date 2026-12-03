const User = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const getUsers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }catch{
        res.status(500).json({
            success:"fals",
            message:error.message
        })
    }
}

const getuserbyId=async(req,res)=>{
    try{
        const userdata=await User.findById(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports={getUsers,getuserbyId}