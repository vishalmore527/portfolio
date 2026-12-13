import express from "express";
import Settings from "../models/Settings.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const s = await Settings.findOne({ key: "main" });
  res.json({ photoUrl: s?.photoUrl || "", resumeUrl: s?.resumeUrl || "" });
});

router.put("/", protect, async (req, res) => {
  const update = {};
  for (const field of ["photoUrl", "resumeUrl"]) {
    if (field in req.body) {
      const v = req.body[field];
      const ok = typeof v === "string" && (v === "" || v.startsWith("https://res.cloudinary.com/"));
      if (!ok) return res.status(400).json({ message: `Invalid ${field}` });
      update[field] = v;
    }
  }
  const s = await Settings.findOneAndUpdate(
    { key: "main" },
    { $set: update },
    { new: true, upsert: true }
  );
  res.json({ photoUrl: s.photoUrl, resumeUrl: s.resumeUrl });
});

export default router;