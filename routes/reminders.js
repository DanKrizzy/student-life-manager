
const express = require("express");
const Reminder = require("../models/Reminder");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  res.json(await Reminder.find({ userId: req.user.id }));
});

router.post("/", auth, async (req, res) => {
  const r = new Reminder({ ...req.body, userId: req.user.id });
  await r.save();
  res.json(r);
});

module.exports = router;
