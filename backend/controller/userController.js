const user = require("../models/user")

const registerUser=async(req, res)=>{
    try{
        const {name,age,email,password}=req.body
        
        if(!name || !age|| !email || !password){
            return res.status(400).json({
                success:false,
                message:"fields are missing",
                data:error
            })
        }

        const extinguser=await user.findOne({email})

        if(extinguser){
            return res.status(409).json({
                success:false,
                message:"already exists",
                exist:true,
                data:email
            })
        }

        const data=new User({
            name,
            age,
            email,
            password
        })

        await data.save()
        res.status(200).json({
            success:true,
            message:"Data stored successfully",
            data: data
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Registration failed",
            data: error
        })
    }
}

const loginUser=async(req,res)=>{
    try{
    const {email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
        return res.status(400).json({
            success:false,
            message:"No user id found"
        })
    }
    if(user.password !== password){
        return res.status(400).json({
            success:false,
            message:"incorrect password"    
        })
    }
    return res.status(200).json({
        success:true,
        message:"login success",
        user:{
            name:user.name,
            id:user._id,
            email:user.email,
            password:user.password,
            age:user.age
        }    
    })}
    catch(error){
        res.status(500).json({
            success:false,
            message:"Login failed",
            data: error,message
        })
    }
}

module.exports={registerUser,loginUser}