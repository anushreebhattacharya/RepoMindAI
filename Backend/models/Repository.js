const mongoose=require('mongoose')

const repositorySchema= new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true
  },
  owner:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  files:[{
    type:String,
    required:true
  }],
  ingestionStatus:{
    type:String,
    enum:["pending","processing","completed","failed"],
    default:"pending"
  },
  totalFiles:{
    type:Number,
    default:0
  },
  totalChunks:{
    type:Number,
    default:0
  },
  errorMessage:{
    type:String,
    default:""
  }
})

const Repository=mongoose.model("Repository",repositorySchema)
module.exports=Repository