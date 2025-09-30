const express = require("express");
const router = express.Router();
const {
  getTasks,
  singleTask,
  createTask,
  deleteTask,
  updateTask,
} = require("../controllers/task.controller");

router.get("/tasks", getTasks);
router.get("/tasks/:id", singleTask);
router.post("/tasks", createTask);
router.delete("/tasks/:id", deleteTask);
router.patch("/tasks/:id", updateTask);
module.exports = router;
