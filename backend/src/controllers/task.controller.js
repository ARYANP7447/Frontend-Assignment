const Task = require("../models/task.model");

exports.createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, createdBy: req.user.userId });
  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = req.user.role === "admin"
    ? await Task.find()
    : await Task.find({ createdBy: req.user.userId });
  res.json(tasks);
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};
