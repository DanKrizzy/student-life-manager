
const mongoose = require("mongoose");

const GradeSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  course: String,
  assignment: String,
  score: Number
});

module.exports = mongoose.model("Grade", GradeSchema);
