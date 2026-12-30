const mongoose=require("mongoose")

const chatSchema=new mongoose.Schema({
  title:{
    type:String,
    default:"New Chat"
  },
  repository:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Repository",
    required:true
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  }
})

const Chat=mongoose.model("Chat", chatSchema)
module.exports=Chat