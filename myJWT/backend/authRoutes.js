const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./userModel");

const router = express.Router();
const SECRET = "classdemo123";
// REGISTER
router.post("/register", async (req,res)=>{
 const {username,password} = req.body;
 const hashed = await bcrypt.hash(password,10);
 const user = new User({
  username,
  password:hashed
 });
 await user.save();
 res.json({message:"User registered"});
});

router.post("/login", async (req,res)=>{
    const {username,password} = req.body;
    // console.log("Username= ", username)
    // console.log("Password= ",password)
    const user = await User.findOne({username});
    // console.log("User Found from DB= ",user);
    if(!user){
        return res.status(401).json({message:"User not found"});
    }

    const valid = await bcrypt.compare(password,user.password);
    if(!valid){
        return res.status(401).json({message:"Wrong password"});
    }
    const token = jwt.sign(
        {userId:user._id,username:user.username,role:user.role},
        SECRET,
        {expiresIn:"1h"}
    );

    res.json({token});
});

module.exports = router;