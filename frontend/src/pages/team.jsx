import { useEffect } from "react";
import API from "../components/api";
import { useState } from "react";

function Team() {
    const[udata,setUdata]=useState()
    useEffect(()=>{
        const getuserby=async()=>{
            try{
                const token=localStorage.getItem("token")
                const response=await API.get("/api/users/getuserbyId",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                })
                if(response.data.success){
                    setUdata(response.data.data)
                }
                else{
                    console.log(response.data.message)
                }
        }catch(error){
            response.status(500).json({
                success:false,
                message:"failed"
            })
        }
        }
        getuserby()
    },[])
    
    return ( 
       <> 
       <div>{udata?.name}</div>
       <div>{udata?.age}</div>
       <div>{udata?.email}</div>
       </>
     );
}

export default Team;