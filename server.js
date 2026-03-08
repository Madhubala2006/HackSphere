const express = require("express")
const cors = require("cors")
const http = require("http")
const sqlite3 = require("sqlite3").verbose()
const multer = require("multer")
const path = require("path")
const { Server } = require("socket.io")

/* SERVER SETUP */

const app = express()
const server = http.createServer(app)

const io = new Server(server,{
cors:{origin:"*"}
})

app.use(cors())
app.use(express.json())

/* DATABASE */

const db = new sqlite3.Database("./hacksphere.db",(err)=>{

if(err){
console.log("Database error",err)
}else{
console.log("Database Connected")
}

})

/* CREATE TABLES */

db.serialize(()=>{

db.run(`CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT UNIQUE,
password TEXT
)`)

db.run(`CREATE TABLE IF NOT EXISTS hackathons(
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT,
description TEXT,
deadline TEXT,
organizer TEXT,
email TEXT,
telegram TEXT,
whatsapp TEXT,
meeting TEXT
)`)

db.run(`CREATE TABLE IF NOT EXISTS teams(
id INTEGER PRIMARY KEY AUTOINCREMENT,
hackathonId INTEGER,
teamName TEXT,
members TEXT
)`)

db.run(`CREATE TABLE IF NOT EXISTS submissions(
id INTEGER PRIMARY KEY AUTOINCREMENT,
hackathonId INTEGER,
team TEXT,
project TEXT,
file TEXT,
score INTEGER DEFAULT 0
)`)

})

/* FILE UPLOAD SETUP */

const storage = multer.diskStorage({

destination:"uploads/",

filename:(req,file,cb)=>{
cb(null,Date.now()+path.extname(file.originalname))
}

})

const upload = multer({storage})

/* REGISTER */

app.post("/api/register",(req,res)=>{

const {name,email,password} = req.body

db.run(
"INSERT INTO users(name,email,password) VALUES(?,?,?)",
[name,email,password],
(err)=>{

if(err){
return res.json({success:false,message:"User already exists"})
}

res.json({success:true})

})

})

/* LOGIN */

app.post("/api/login",(req,res)=>{

const {email,password} = req.body

db.get(
"SELECT * FROM users WHERE email=? AND password=?",
[email,password],
(err,row)=>{

if(row){
res.json({success:true,user:row})
}else{
res.json({success:false,message:"Invalid credentials"})
}

})

})

/* CREATE HACKATHON */

app.post("/api/createHackathon",(req,res)=>{

const {
title,
description,
deadline,
organizer,
email,
telegram,
whatsapp,
meeting
} = req.body

db.run(
`INSERT INTO hackathons
(title,description,deadline,organizer,email,telegram,whatsapp,meeting)
VALUES(?,?,?,?,?,?,?,?)`,
[title,description,deadline,organizer,email,telegram,whatsapp,meeting],
(err)=>{

if(err){
return res.json({success:false})
}

res.json({success:true})

})

})

/* GET ALL HACKATHONS */

app.get("/api/hackathons",(req,res)=>{

db.all("SELECT * FROM hackathons",(err,rows)=>{

if(err){
return res.json([])
}

res.json(rows)

})

})

/* JOIN HACKATHON */

app.post("/api/join",(req,res)=>{

const {hackathonId,user} = req.body

db.run(
"INSERT INTO teams(hackathonId,teamName,members) VALUES(?,?,?)",
[hackathonId,"Participant",user],
(err)=>{

if(err){
return res.json({success:false})
}

res.json({success:true})

})

})

/* PARTICIPANT COUNT */

app.get("/api/participants/:id",(req,res)=>{

db.all(
"SELECT * FROM teams WHERE hackathonId=?",
[req.params.id],
(err,rows)=>{

if(err){
return res.json({count:0})
}

res.json({count:rows.length})

})

})

/* PROJECT SUBMISSION */

app.post("/api/submit",upload.single("file"),(req,res)=>{

const {hackathonId,team,repo} = req.body

const file = req.file ? req.file.filename : null

db.run(
"INSERT INTO submissions(hackathonId,team,project,file) VALUES(?,?,?,?)",
[hackathonId,team,repo,file],
(err)=>{

if(err){
return res.json({success:false})
}

res.json({success:true})

})

})

/* LEADERBOARD */

app.get("/api/leaderboard/:id",(req,res)=>{

db.all(
"SELECT * FROM submissions WHERE hackathonId=? ORDER BY score DESC",
[req.params.id],
(err,rows)=>{

if(err){
return res.json([])
}

res.json(rows)

})

})

/* REALTIME CHAT */

let users = 0

io.on("connection",(socket)=>{

users++

io.emit("participants",users)

socket.on("disconnect",()=>{

users--

io.emit("participants",users)

})

socket.on("sendMessage",(data)=>{

io.emit("receiveMessage",data)

})

})

/* START SERVER */

server.listen(5000,()=>{

console.log("Server running on port 5000")

})