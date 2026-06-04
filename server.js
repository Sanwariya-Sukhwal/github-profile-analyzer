require("dotenv").config();

const express = require("express");
const cors = require("cors");

const githubRoutes = require("./routes/githubRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/github", githubRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("GitHub Profile Analyzer API Running");
});

// Server
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});