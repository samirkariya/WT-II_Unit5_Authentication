const jwt = require("jsonwebtoken");
const SECRET = "classdemo123";
const verifyToken = (req,res,next) => {
    const token = req.headers.authorization;
    // console.log("Testing Token= ",token);
    if(!token){
        return res.status(403).json({message:"Token required"});
    }
    try{
        const decoded = jwt.verify(token,SECRET);
        req.user = decoded;
        console.log("Decoded value= ",decoded)
        console.log("Req user= ",req.user);
        next();
    }catch(err){
        res.status(401).json({message:"Invalid Token"});
    }
}
module.exports = verifyToken;