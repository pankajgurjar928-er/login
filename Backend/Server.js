const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const bcrypt = require("bcrypt")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://pankajgurjar928_db_user:pankaj12@login.jdvjpv2.mongodb.net/?appName=login")

const UserSchema = new mongoose.Schema({
 email:String,
 password:String
})

const User = mongoose.model("User",UserSchema)

app.post("/register",async(req,res)=>{

 const {email,password} = req.body

 const hash = await bcrypt.hash(password,10)

 const user = new User({
  email,
  password:hash
 })

 await user.save()

 res.json({message:"User saved"})

})

app.listen(5000,()=>{
 console.log("Server running on port 5000")
})