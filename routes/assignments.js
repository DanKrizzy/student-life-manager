
const express = require("express");
const Assignment = require("../models/Assignment");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const data = await Assignment.find({ userId: req.user.id });
  res.json(data);
});

router.post("/", auth, async (req, res) => {
  const a = new Assignment({ ...req.body, userId: req.user.id });
  await a.save();
  res.json(a);
});

router.delete("/:id", auth, async (req, res) => {
  await Assignment.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ msg: "Deleted" });
});

module.exports = router;
