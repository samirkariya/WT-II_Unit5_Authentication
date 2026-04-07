const express = require("express");
const cors = require("cors");

const connectDB = require("./dbConnection");
const authRoutes = require("./authRoutes");
const verifyToken = require("./authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/auth",authRoutes);


// Protected Route
app.get("/api",verifyToken,(req,res)=>{

 res.json({
  message:"Welcome to Dashboard",
  user:req.user
 });

});

app.listen(5000,()=>{
 console.log("Server running on port 5000");
});