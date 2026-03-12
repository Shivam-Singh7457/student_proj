const express = require("express")
const mongoose = require("mongoose")
const bodyParser = require("body-parser")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

/* MongoDB Atlas Connection */

mongoose.connect("mongodb+srv://123ad0061_db_user:Shivam123@cluster-10.pmpkblo.mongodb.net/?appName=Cluster-10")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


/* Schemas */

const userSchema = new mongoose.Schema({
username:String,
password:String,
role:String
})

const assignmentSchema = new mongoose.Schema({
title:String,
course:String,
due_date:String,
description:String
})

const submissionSchema = new mongoose.Schema({
student_name:String,
assignment_title:String,
answer:String,
submission_date:String,
status:String
})


const User = mongoose.model("User",userSchema)
const Assignment = mongoose.model("Assignment",assignmentSchema)
const Submission = mongoose.model("Submission",submissionSchema)



/* REGISTER */

app.post("/register",async(req,res)=>{

const user = new User(req.body)

await user.save()

res.send("Registered")

})



/* LOGIN */

app.post("/login",async(req,res)=>{

const {username,password}=req.body

const user = await User.findOne({username,password})

if(user){

res.json(user)

}else{

res.json({message:"Invalid Login"})

}

})



/* CREATE ASSIGNMENT (Faculty) */

app.post("/assignment/create",async(req,res)=>{

const assignment = new Assignment(req.body)

await assignment.save()

res.send("Assignment Created")

})



/* GET ASSIGNMENTS */

app.get("/assignments",async(req,res)=>{

const data = await Assignment.find()

res.json(data)

})



/* SUBMIT ASSIGNMENT */

app.post("/submit",async(req,res)=>{

const submission = new Submission(req.body)

await submission.save()

res.send("Submitted")

})



/* VIEW SUBMISSIONS (Faculty) */

app.get("/submissions",async(req,res)=>{

const data = await Submission.find()

res.json(data)

})


app.listen(3000,()=>{

console.log("Server running on port 3000")

})