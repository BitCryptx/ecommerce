require("dotenv").config()
const mongoose  = require("mongoose")
const User = require("../Models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")



const SignInController = async(req , res)=>{
    try {
        const {username , email , password} = req.body
        if(!username || !email || !password){
            return res.status(400).json({
                sucess : false ,
                message : "All fields are required to fill"
            })
        }
        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/ ;
        if(!email.match(emailFormat)){
            return res.status(400).json({
                success : false ,
                message : "Enter valid email"
            })
        }
        
        const passwordFormat = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
        if (!password.match(passwordFormat)){
            return res.status(400).json({
                success : false ,
                message : "Enter valid password"
            })
        }
        const AlreadyExistingUser = await User.findOne({email})
        if(AlreadyExistingUser){
            return res.status(400).json({
                success : false ,
                message : "User Already Exists. Try again with new Credentials"
            })
        }
        const saltRounds = parseInt(process.env.SALTROUNDS)
        const hashedPassword = await bcrypt.hash(password , saltRounds)
        if(!hashedPassword){
            return res.status(403).json({
                success:false ,
                message : "Hashing Password Error"
            })
        }
        const NewUser = new User({
            username , 
            email , 
            password : hashedPassword
        })
        await NewUser.save();
        if(NewUser){
            return res.status(201).json({
                success : true ,
                message : "User created successfully" ,
            })
        }else {
            return res.status(400).json({
                success : false ,
                message : "Try Again"
            })
        }

    } catch (error) {
        console.log(`Error : ${error.message}`)
        return res.status(500).json({
            success : false ,
            message : "Internal Server Error" ,
            error : error.message
        })
    }
}

const LoginController = async(req , res)=>{
    const {email , userpassword} = req.body 
    try {
        if(!email || !userpassword){
            return res.status(400).json({
                success : false ,
                message : "All fields are required to fill"
            })
        }
        const emailFormat = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/ ;
        if(!email.match(emailFormat)){
            return res.status(400).json({
                success : false ,
                message : "Enter valid email"
            })
        }
        
        const passwordFormat = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
        if (!userpassword.match(passwordFormat)){
            return res.status(400).json({
                success : false ,
                message : "Enter valid password"
            })
        }
        
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({
                success: false ,
                message: "Sign In First"
            })
        }
        const {password} = user
        const comparedPassword = await bcrypt.compare(userpassword ,password)
        if(!comparedPassword){
            return res.status(401).json({
                success : false ,
                message : "Invalid Credentials"
            })
        }
        // for jwt configuration i need payload and token 
        const payload = {
            email : email ,
            password : password
        }
        const jwt_secret = process.env.JWT_TOKEN
        const token = jwt.sign(payload  , jwt_secret , {
            expiresIn : "10m"
        })
        res.status(200).json({
            success : true ,
            message : "Logged successfully" ,
            data : {
                token
            }
        })

    } catch (error) {
        console.log(`Error : ${error.message}`)
        return res.status(500).json({
            success : false ,
            message : "Internal Server Error" ,
            error : error.message
        })
    }
}

const ForgotPasswordController = async (req, res) => {
    const { email, oldPassword, newPassword, confirmPassword } = req.body;

    try {
        
        if (!email || !oldPassword || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required to fill",
            });
        }

        
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match correctly",
            });
        }

        
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No user exists. Sign up first.",
            });
        }

       
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Old password is incorrect",
            });
        }

        
        const saltRounds = parseInt(process.env.SALTROUNDS) || 10;
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

       
        await User.updateOne(
            { email },
            { $set: { password: hashedPassword } }
        );

        
        res.status(200).json({
            success: true,
            message: "Password reset successfully",
        });

    } catch (error) {
        console.log(`Error : ${error.message}`);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
}        
    
module.exports = {
    SignInController , 
    LoginController ,
    ForgotPasswordController
}