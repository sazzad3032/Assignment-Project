const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body;
  if (!password || !confirmPassword) return res.status(400).json({ message: "Password required" });
  if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashedPassword, role: role || "user" });
  await newUser.save();

  res.json({ success: true, user: { name, email, role: newUser.role } });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Invalid password" });

  res.json({ success: true, user: { name: user.name, email: user.email, role: user.role } });
});

module.exports = router;
