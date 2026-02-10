
const express = require("express");
const Grade = require("../models/Grade");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  res.json(await Grade.find({ userId: req.user.id }));
});

router.post("/", auth, async (req, res) => {
  const g = new Grade({ ...req.body, userId: req.user.id });
  await g.save();
  res.json(g);
});

module.exports = router;
