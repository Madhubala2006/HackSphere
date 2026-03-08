const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const hackFile = path.join(__dirname, "../data/hackathons.json");

// GET ALL HACKATHONS
router.get("/", (req, res) => {
  const hacks = JSON.parse(fs.readFileSync(hackFile));
  res.json(hacks);
});

// CREATE HACKATHON
router.post("/create", (req, res) => {
  const { title, date, prize } = req.body;

  const hacks = JSON.parse(fs.readFileSync(hackFile));

  hacks.push({ title, date, prize });

  fs.writeFileSync(hackFile, JSON.stringify(hacks, null, 2));

  res.json({ message: "Hackathon created!" });
});

module.exports = router;