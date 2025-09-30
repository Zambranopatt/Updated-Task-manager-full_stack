const mongoose = require("mongoose");
const TaskSchema = mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
      minlength: 5,
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["Pending", "In-progress", "Completed"],
      default: "Pending",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
  },
  { timestamps: true }
);

const taskModel = mongoose.model("Task", TaskSchema);
module.exports = taskModel;
