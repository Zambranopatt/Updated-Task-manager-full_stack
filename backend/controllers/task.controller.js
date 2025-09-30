const Task = require("../models/Task");
//use success flag in json data like {success:  true}

const getTasks = async (req, res) => {
  try {
    const task = await Task.find();
    res.status(200).json({
      success: true,
      message: "All task fetch successfully",
      data: task,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: true, message: "Error Fetching", error: error.message });
  }
};
const singleTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ success: false, message: "Task not found" });
      return;
    }
    res
      .status(200)
      .json({ success: true, message: "Fetch single task", data: task });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error Fetching single task",
      error: error.message,
    });
  }
};

const createTask = async (req, res) => {
  try {
    const { task, date, status, priority } = req.body;
    if (!task) {
      res.status(404).json({ success: false, message: "Task required!" });
      return;
    }
    const newTask = await Task.create({ task, date, status, priority });
    res.status(201).json({
      success: true,
      message: "Task created",
      data: newTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating task",
      error: error.message,
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { task, date, status, priority } = req.body;
    const updTask = await Task.findByIdAndUpdate(
      id,
      { task, date, status, priority },
      { new: true, runValidators: true }
    );
    if (!updTask) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    res.status(200).json({
      success: true,
      message: "Task updated",
      data: updTask,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating task",
      error: error.message,
    });
  }
};
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const removeTask = await Task.findByIdAndDelete(id);
    if (!removeTask) {
      res.status(404).json({ success: false, message: "Task not found" });
      return;
    }
    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting task",
      error: error.message,
    });
  }
};

module.exports = {
  getTasks,
  singleTask,
  createTask,
  deleteTask,
  updateTask,
};
