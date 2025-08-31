const express = require("express");
const User = require("../models/User");
const router = express.Router();

// Get all users
router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Delete user
router.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "User deleted" });
});

// Update user role
router.put("/users/:id", async (req, res) => {
  const { role } = req.body;
  const updated = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  res.json(updated);
});

module.exports = router;
