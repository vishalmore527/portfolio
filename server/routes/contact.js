import express from "express";
import Message from "../models/Message.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// Public: send a message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, body } = req.body;
    if ([name, email, body].some((v) => typeof v !== "string" || !v.trim())) {
      return res.status(400).json({ message: "Name, email and message are required" });
    }
    if (name.length > 100 || email.length > 200 || (subject || "").length > 200 || body.length > 3000) {
      return res.status(400).json({ message: "Input too long" });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email" });
    }
    await Message.create({ name, email, subject, body });
    res.status(201).json({ message: "Message sent" });
  } catch (err) {
    res.status(400).json({ message: "Could not send message" });
  }
});

// Admin only later (we'll protect these with auth)
router.get("/", protect, async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

router.patch("/:id", protect, async (req, res) => {
  const msg = await Message.findByIdAndUpdate(
    req.params.id,
    { read: true },
    { new: true }
  );
  res.json(msg);
});

export default router;