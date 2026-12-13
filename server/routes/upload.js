import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import protect from "../middleware/auth.js";

const router = express.Router();

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    ALLOWED.includes(file.mimetype)
      ? cb(null, true)
      : cb(new Error("Only JPG, PNG, WebP or PDF files are allowed")),
});

router.post("/", protect, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const stream = cloudinary.uploader.upload_stream(
      { folder: "portfolio", resource_type: "auto" },
      (error, result) => {
        if (error) {
          console.error(error);
          return res.status(500).json({ message: "Upload failed" });
        }
        res.status(201).json({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(req.file.buffer);
  });
});

export default router;