import { useState } from 'react'
import ki from "../assets/ki.jpg"
import API from "../components/api"
import { useLocation, useNavigate,Link } from 'react-router-dom'
import {jwtDecode} from "jwt-decode"
function Login(){
    const location=useLocation();
    const navigate=useNavigate();
    const [logindata ,setLogindata]=useState({
      email:" ",
      password:" "
    })
    function handlechange(e){
      setLogindata({...logindata,
      [e.target.name]:e.target.value
      })
    }
    const print=async(e)=>{
      e.preventDefault()
      try{
        const response= await API.post("/api/auth/login",logindata)
        if(response.data.success===true){
        localStorage.setItem("token", response.data.token)  
        console.log("Token stored:", localStorage.getItem("token"));
        const decode=jwtDecode(response.data.token)
        if(decode.role==="admin"){ 
          alert("Login success!")
            navigate("/admin/userdetails",{state:response.data.message})}
            else{
              alert("Login success!!")
            navigate("/dashboard",{state:response.data.message})
            }
        }
        }
        catch(error){
            console.log(error.response?.data?.message)
        }
    }
    return(     
    <div>
    <div className='text-red-500 text-4xl font-serif text-center '>KADINAMA IRUNGA</div><br></br> 
    <img src={ki} alt="A clear description of the image" className='block mx-auto w-1/2' /><br></br>

    <form onSubmit={print}>
    <div className="flex flex-col items-center space-y-4 border border-gray-300 rounded-lg p-4 w-fit mx-auto bg-gray-50">
    
    <div>
    Email :  <input required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600" 
                type="email" placeholder='Enter emaill' name="email" onChange={handlechange}></input>
    </div>  

    <div>
    Password :  <input required className="border border-gray-300 rounded-md px-3 py-2 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600" 
                  type="password" placeholder='Enter password' name="password"  onChange={handlechange}></input>
    </div><br></br>
    
    <button className="bg-blue-600 text-white  px-4 py-2 rounded-lg  hover:bg-blue-700 active:bg-blue-800  transition-colors cursor-pointer" 
            type="Submit">Login</button>
    </div>
    </form><br></br>

    <p className="text-center">Don't have an account?<Link className="text-blue-700"to="/register">Register</Link></p>    
    </div>
    )
  }
export default Login