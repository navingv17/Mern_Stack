const User = require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()

const registerUser=async(req, res)=>{
    try{
        const {name,age,email,password}=req.body
        // if(!name || !age|| !email || !password){
        //     return res.status(400).json({
        //         success:false,
        //         message:"fields are missing"
        //     })
        // }
        const existinguser=await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"already exists",
                exist:true,
                data:email
            })
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data=new User({
            name,
            age,
            email,
            password:hashedpassword
        })

        await data.save()
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data: data
        })
    }
    catch(error){
        if(error.message==="Validation error"){
            return res.status(409).json({
            success:false,
            message:error.message
        })}
        if(error.code===11000){
            return res.status(400).json({
                success:false,
                message:"Email already exists",
            })
        }
        res.status(500).json({
            success:false,
            message:"Registration failed",
            data: error.message
        })
    }
}

const loginUser=async(req,res)=>{
    try{
    const {email,password}=req.body;
    const user=await User.findOne({email});    
    
    if(!user){
        return res.status(400).json({
            success:false,
            message:"Incorrect email"
        })
    }
    const isLogin= await bcrypt.compare(password,user.password)
    if(!isLogin){
        return res.status(400).json({
            success:false,
            message:"Incorrect password"    
        })
    }
    const token=jwt.sign(
        {
            id:user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn : "1d"
        })
    console.log(token)
     res.status(200).json({
        success:true,
        message:"login success",
        token:token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            age:user.age
        }    
    })}
    catch(error){
    res.status(500).json({
        success:false,
        message:"Login failed",
        data:error.message
    })
}
}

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

module.exports={registerUser,loginUser,getUsers}