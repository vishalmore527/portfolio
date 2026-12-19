import express from "express";
import Certificate from "../models/Certificate.js";
import protect from "../middleware/auth.js";

const router = express.Router();

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Only accept the fields we expect
const clean = (b) => ({
  title: str(b.title, 150),
  issuer: str(b.issuer, 150),
  issueDate: str(b.issueDate, 7),
  credentialUrl: str(b.credentialUrl, 500),
  fileUrl: str(b.fileUrl, 500),
});

const validate = (c) => {
  if (!c.title) return "Title is required";
  if (c.issueDate && !/^\d{4}-\d{2}$/.test(c.issueDate)) return "Invalid date";
  if (c.credentialUrl && !/^https?:\/\//i.test(c.credentialUrl))
    return "Verification link must start with http:// or https://";
  if (c.fileUrl && !c.fileUrl.startsWith("https://res.cloudinary.com/"))
    return "Invalid file URL";
  return null;
};

// Public
router.get("/", async (req, res) => {
  const certs = await Certificate.find().sort({ issueDate: -1, createdAt: -1 });
  res.json(certs);
});

// Admin only
router.post("/", protect, async (req, res) => {
  try {
    const data = clean(req.body);
    const problem = validate(data);
    if (problem) return res.status(400).json({ message: problem });
    const cert = await Certificate.create(data);
    res.status(201).json(cert);
  } catch (err) {
    res.status(400).json({ message: "Could not save certificate" });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const data = clean(req.body);
    const problem = validate(data);
    if (problem) return res.status(400).json({ message: problem });
    const cert = await Certificate.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });
    if (!cert) return res.status(404).json({ message: "Not found" });
    res.json(cert);
  } catch (err) {
    res.status(400).json({ message: "Could not update certificate" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    await Certificate.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: "Could not delete certificate" });
  }
});

export default router;