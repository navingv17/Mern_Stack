import { useEffect, useState } from "react";
import API from "../../components/api";
function UserDetails() {
    const [userdata,setUserdata]=useState([])
    useEffect(()=>{
        
            const getdata=async()=>{
                try{
                const token=localStorage.getItem("token")
                if (!token) {
            console.log("Token not found. Please login.");
            
}
                const response=await API.get("/api/users/getusers",{
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                })
                if(response.data.success){
                    setUserdata(response.data.data)
                }
                else{
                    console.log("No data")
                }} 
                  
        catch(error) {
    console.log("Error status:", error.response?.status);
    console.log("Backend error:", error.response?.data);
    console.log("Error message:", error.message);
}}
    getdata()
},[]);
    
    return ( 
        <div>Dashboard page
            <table>
                <thead>
                    <tr>
                    <th>S.NO</th>
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
     );
}

export default UserDetails;