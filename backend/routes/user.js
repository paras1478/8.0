const express = require("express");
const zod = require("zod");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { User, Account } = require("../db");
const { JWT_SECRET } = require("../config");
const { authMiddleware } = require("../middleware");

const router = express.Router();

/* ===== Validation Schemas ===== */
const signupSchema = zod.object({
  username: zod.string().email(),
  firstName: zod.string(),
  lastName: zod.string(),
  password: zod.string().min(6),
});

const signinSchema = zod.object({
  username: zod.string().email(),
  password: zod.string(),
});

const updateSchema = zod.object({
  password: zod.string().optional(),
  firstName: zod.string().optional(),
  lastName: zod.string().optional(),
});

/* ===== Signup Route ===== */
router.post("/signup", async (req, res) => {
  try {
    const parsedData = signupSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(400).json({ message: "Invalid inputs" });
    }

    const { username, password, firstName, lastName } = req.body;

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashedPassword,
      firstName,
      lastName,
    });

    await Account.create({
      userId: user._id,
      balance: 1 + Math.random() * 10000, // Give random starting balance
    });

    const token = jwt.sign({ userId: user._id }, JWT_SECRET);

    res.status(201).json({
      message: "User created successfully",
      token,
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* ===== Signin Route ===== */
router.post("/signin", async (req, res) => {
  try {
    const parsedData = signinSchema.safeParse(req.body);
    if (!parsedData.success) {
      return res.status(400).json({ message: "Invalid inputs" });
    }

    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET);

    res.json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.error("Signin Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* ===== Update profile ===== */
router.put("/", authMiddleware, async (req, res) => {
  try {
    const parsedData = updateSchema.safeParse(req.body);

    if (!parsedData.success) {
      return res.status(400).json({ message: "Invalid inputs" });
    }

    await User.updateOne({ _id: req.userId }, req.body);

    res.json({ message: "Updated successfully" });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* ===== Search users (Bulk search) ===== */
router.get("/bulk", async (req, res) => {
  try {
    const filter = req.query.filter || "";

    const users = await User.find({
      $or: [
        { firstName: { $regex: filter, $options: "i" } },
        { lastName: { $regex: filter, $options: "i" } },
      ],
    });

    res.json({
      user: users.map((u) => ({
        _id: u._id,
        username: u.username,
        firstName: u.firstName,
        lastName: u.lastName,
      })),
    });
  } catch (error) {
    console.error("Bulk search error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
