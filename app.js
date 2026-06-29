require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const studentRoutes = require("./routes/studentRoutes");

app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server Running On Port ${PORT}`);
});