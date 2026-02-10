
const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  text: String,
  remindAt: Date,
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Reminder", ReminderSchema);
