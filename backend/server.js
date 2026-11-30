const express=require("express")
const cors=require("cors")
const app=express()
app.use(cors())
app.use(express.json())

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"okay success"
    })
})

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})
