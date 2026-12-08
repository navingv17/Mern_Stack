const mongoose=require("mongoose")
const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true,
        minlength:[3,"Name must be 3characters minimum."]
    },
    age:{
        type:Number,
        required:[true,"Age is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[5,"Name must be 3characters minimum."]
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})
module.exports=mongoose.model("User",userSchema)