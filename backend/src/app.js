const express = require("express");
const cors = require("cors");

const authRoutes = require("./routers/auth.router");
const taskRoutes = require("./routers/task.router");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

module.exports = app;
