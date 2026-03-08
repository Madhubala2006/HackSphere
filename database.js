const sqlite3 = require("sqlite3").verbose()

const db = new sqlite3.Database("./hacksphere.db")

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

db.run(`CREATE TABLE IF NOT EXISTS submissions(
id INTEGER PRIMARY KEY AUTOINCREMENT,
hackathonId INTEGER,
team TEXT,
project TEXT,
file TEXT,
score INTEGER DEFAULT 0
)`)

})

module.exports = db