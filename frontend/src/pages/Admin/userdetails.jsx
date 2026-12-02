import { useEffect, useState } from "react";
import API from "../../components/api";
function UserDetails() {
    const [userdata,setUserdata]=useState([])
    useEffect(()=>{
        try{
            const getdata=async()=>{
                const response=await API.get("/api/users/getusers")
                if(response.data.success){
                    setUserdata(response.data.data)
                }
                else{
                    console.log("No data")
                }} 
                getdata()  
        }catch(error){
        console.log(error.message)
    }
    
},[])
    
    const  checkendpoint=async()=>{
        const response=await API.get("/api/get")
        console.log(response.data)
    }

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