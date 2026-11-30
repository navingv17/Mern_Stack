const User= require("../models/user")

const registerUser=async(req, res)=>{
    try{
        const {name,age,email,password}=req.body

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
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Registration failed",
            data: error
        })
    }
}
module.exports={registerUser}