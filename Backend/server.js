const express=require("express");
const dotenv=require("dotenv");
const connectDB=require("./config/db");
const cors=require("cors");
const path=require("path");
const authRoutes=require("./routes/authRoutes");
const repositoryRoutes = require("./routes/repositoryRoutes");
const userRoutes=require("./routes/userRoutes");
const uploadRoutes=require("./routes/uploadRoutes")
const chatRoutes = require("./routes/chatRoutes");

dotenv.config();
connectDB();

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/repositories", repositoryRoutes);
app.use("/api/users", userRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/chats", chatRoutes);

app.use(require("./middleware/errorMiddleware"));

app.listen(process.env.PORT,()=>{
  console.log(`Server running on port ${process.env.PORT}`)
})