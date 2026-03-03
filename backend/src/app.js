const express = require("express");
const cors = require("cors");
const claimRoutes = require("./routes/claimRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/claims", claimRoutes);
app.use("/api/auth", authRoutes);


module.exports = app;