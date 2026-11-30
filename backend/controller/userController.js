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

// const getAllUsers = async (req, res) => {
//   try {

//     const users = await User.find().select("-password");

//     return res.status(200).json({
//       success: true,
//       count: users.length,
//       data: users,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch users",
//       data: error.message,
//     });
//   }
// };

// // Get a single user by ID (e.g., /api/users/:id)
// const getUserById = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select("-password");

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       data: user,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch user",
//       data: error.message,
//     });
//   }
// };
// module.exports={getAllUsers}
// module.exports={getUserById}
module.exports={registerUser}