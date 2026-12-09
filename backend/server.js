const express=require("express")
const cors=require("cors")
const connectDB=require("./config/db")
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errormiddleware =require("./middleware/errorhandlingmiddleware")
const dotenv=require("dotenv")
const limiter = require("./middleware/ratelimitmiddleware")
dotenv.config()
connectDB();

const app=express()

const allowedorigins=["http://localhost:5173","https://mern-stack-kadinama-iru.vercel.app"]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods:["PUT","POST","GET","PATCH","DELETE"],
    allowedHeader:["Content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

//app.use(limiter)
app.use("/api/users", userRoutes);
app.use("/api/auth", limiter,authRoutes);
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})
