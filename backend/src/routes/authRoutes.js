const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

const SECRET = "supersecretkey";

router.post("/login", (req, res) => {
  const { username } = req.body;

  // Mock users (replace later with DB check)
  if (username === "admin") {
    const token = jwt.sign({ role: "Admin" }, SECRET, { expiresIn: "1h" });
    return res.json({ token, role: "Admin" });
  }

  if (username === "agent") {
    const token = jwt.sign({ role: "Agent" }, SECRET, { expiresIn: "1h" });
    return res.json({ token, role: "Agent" });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

module.exports = router;