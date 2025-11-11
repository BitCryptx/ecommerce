const express = require("express")
const Router = express.Router()
const {
    SignInController ,    
    LoginController ,
    ForgotPasswordController } = require("../Controllers/Auth");
const AuthMiddleware = require("../Middlewares/Auth")    

Router.post("/sign" , SignInController)
Router.post("/login" , LoginController)
Router.post("/forgot-password" , ForgotPasswordController , AuthMiddleware)

module.exports = Router