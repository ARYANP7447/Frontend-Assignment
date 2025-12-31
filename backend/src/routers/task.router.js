const router = require("express").Router();
const { auth, adminOnly } = require("../middlewares/auth.middleware");
const { createTask, getTasks, deleteTask } = require("../controllers/task.controller");

router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.delete("/:id", auth, adminOnly, deleteTask);

module.exports = router;
