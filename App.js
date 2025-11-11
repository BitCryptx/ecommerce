require("dotenv").config()
const express = require('express')
const app = express()
const {DatabaseConnection} = require("./Config/Database")
const AuthRouter = require("./Routes/Auth") 




DatabaseConnection()

app.use(express.json())
app.use("/auth" , AuthRouter)

const port = process.env.PORT || 5000 
app.listen(port , ()=>{
    console.log(`App is running on the port : ${port}`)
})