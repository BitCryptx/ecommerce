require("dotenv").config()
const mongoose = require("mongoose")


const DatabaseConnection = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database is connected successfully")
    } catch (error) {
        console.log(`Error : ${error.message}`)
        process.exit(1)
    }
}

module.exports = {DatabaseConnection}