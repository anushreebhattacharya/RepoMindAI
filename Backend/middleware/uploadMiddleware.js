const multer=require("multer")

const storage=multer.memoryStorage()

const fileFilter=(req,file,cb)=>{
  if(!file.originalname.toLowerCase().endsWith(".zip")){
    return cb(new error("Only zip files are allowed"));
  }
  cb(null,true)
}

const upload=multer({
  storage:storage,
  limits: {
        fileSize: 10 * 1024 * 1024 // 10 MB
    },

    fileFilter: fileFilter
})

module.exports = upload;