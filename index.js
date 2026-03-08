const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

/* ================= CHAT SYSTEM ================= */
io.on("connection", (socket) => {
  socket.on("sendMessage", (data) => {
    io.emit("receiveMessage", data);
  });
});

/* ================= UTIL FUNCTIONS ================= */
const readData = (file) => {
  return JSON.parse(fs.readFileSync(`./data/${file}`));
};

const writeData = (file, data) => {
  fs.writeFileSync(`./data/${file}`, JSON.stringify(data, null, 2));
};

/* ================= AUTH ================= */
app.post("/register", (req, res) => {
  const users = readData("users.json");

  const newUser = {
    id: uuidv4(),
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role,
    score: 0
  };

  users.push(newUser);
  writeData("users.json", users);

  res.json(newUser);
});

app.post("/login", (req, res) => {
  const users = readData("users.json");

  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  res.json(user);
});

/* ================= HACKATHON ================= */
app.post("/hackathon", (req, res) => {
  const hackathons = readData("hackathons.json");

  const newHack = {
    id: uuidv4(),
    title: req.body.title,
    description: req.body.description,
    date: req.body.date,
    fees: req.body.fees,
    meetingLink: req.body.meetingLink
  };

  hackathons.push(newHack);
  writeData("hackathons.json", hackathons);

  res.json(newHack);
});

app.get("/hackathon", (req, res) => {
  res.json(readData("hackathons.json"));
});

/* ================= SUBMISSION ================= */
app.post("/submit", (req, res) => {
  const submissions = readData("submissions.json");

  const newSubmission = {
    id: uuidv4(),
    userId: req.body.userId,
    hackathonId: req.body.hackathonId,
    idea: req.body.idea,
    projectLink: req.body.projectLink,
    score: 0
  };

  submissions.push(newSubmission);
  writeData("submissions.json", submissions);

  res.json(newSubmission);
});

/* ================= LEADERBOARD ================= */
app.get("/leaderboard", (req, res) => {
  const users = readData("users.json");
  const sortedUsers = users.sort((a, b) => b.score - a.score);
  res.json(sortedUsers);
});

/* ================= SERVER START ================= */
server.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});