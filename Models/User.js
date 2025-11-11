const mongoose = require("mongoose")


const UserModel = new mongoose.Schema({
    username : {
        type : String ,
        maxlength : [50 , "too lengthy"] ,
        minlength : [3 , "too short"],
        required : true 

    },
    email : {
        type : String , 
        required : true ,
        trim : true ,
        unique : true ,
        maxlength : [100 , "too lengthy"] ,
        lowercase : true
    },
    password : {
        type : String ,
        required : true ,
        trim : true ,
        maxlength:[200 , "too lengthy"]
    }
} , {timeStamps : true})

const User = mongoose.model("User" , UserModel)
module.exports = User 