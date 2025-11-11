require("dotenv").config()
const jwt = require("jsonwebtoken")
function AuthMiddleware(req , res , next){
    const auth_headers = req.Headers.Authorization ;
    if(!auth_headers){
        return res.status(401).json({
            success : false ,
            message : "Access Denied. No token provided"
        })
    }
    const token = auth_headers.split(".")[1]
    if(!token){
        res.status(400).json({
            success : false ,
            message : "Token Not Found"
        })
    }
    const decoded = jwt.verify(token , process.env.JWT_TOKEN)
    req.user = decoded
    console.log(decoded)
    console.log(decoded.iat)
    next();

}

module.exports = AuthMiddleware