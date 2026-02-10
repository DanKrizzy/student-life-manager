
const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  title: String,
  course: String,
  description: String,
  dueDate: Date,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Assignment", AssignmentSchema);
