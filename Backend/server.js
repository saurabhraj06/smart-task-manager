const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// routes
const taskRoutes = require("./routes/taskRoutes");
app.use("/tasks", taskRoutes);

// DB connect
const connectDB = require("./config/db");
connectDB();

app.listen(5000, () => {
  console.log("Server running on port 5000");
});