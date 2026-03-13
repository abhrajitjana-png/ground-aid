const express = require("express")

const app = express()

app.use(express.json())
app.use(express.static("public"))

let jobs=[]
let users=[]

// Farmer posts job
app.post("/postJob",(req,res)=>{

const job=req.body
jobs.push(job)

res.send({message:"Job posted successfully"})

})

// Laborers view jobs
app.get("/jobs",(req,res)=>{

res.send(jobs)

})

// Farmer registration
app.post("/register",(req,res)=>{

const user=req.body
users.push(user)

res.send({message:"User registered"})

})

app.listen(3000,()=>{
console.log("Ground-Aid running at http://localhost:3000")
})