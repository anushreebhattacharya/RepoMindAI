const User=require("../models/User")
const generateToken=require("../utils/generateToken")

const registerUser= async(req,res,next)=>{
  try{
    const{name,email,password,profileImage}=req.body
    if(!name || !email || !password){
      res.status(400)
      throw new Error("Please provide all required fields");
    }
    if(password.length<8){
      res.status(400)
      throw new Error("Password must be at least 8 characters long");
    }
    const userExists=await User.findOne({email})
    if(userExists){
      res.status(409)
      throw new Error("User already exists");
    }
    const user=await User.create({
      name,
      email,
      password,
      profileImage:profileImage || ""
    })
    if(user){
      res.status(201).json({
        success:true,
        message:"User registered Succesfully",
        _id:user._id,
        name:user.name,
        email:user.email,
        password:user.password,
        profileImage:user.profileImage
      })
    }
  }catch(error){
    console.log(error)
    res.status(500).json({
      message:error.message || "Internal server error"
    })
  }
}

const loginUser=async(req,res,next)=>{
  try{
    const{email,password}=req.body
    if(!email || !password){
      res.status(400)
      throw new Error("Please provide all required fields");
    }
    const user=await User.findOne({email:email.toLowerCase().trim()})
    if(user && await user.matchPassword(password)){
      res.status(200).json({
        success:true,
        message:"User logged in successfully",
        _id:user._id,
        name:user.name,
        email:user.email,
        token:generateToken(user._id)
      })
    }else{
      res.status(401)
      throw new Error("Invalid email or password");
    }
  }catch(error){
    console.log(error)
    res.status(500).json({
      message:error.message || "Internal server error"
    })
  }
}

module.exports={registerUser, loginUser}