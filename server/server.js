import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import projectRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contact.js";
import authRoutes from "./routes/auth.js";
import uploadRoutes from "./routes/upload.js";
import settingsRoutes from "./routes/settings.js";
import certificateRoutes from "./routes/certificates.js";

dotenv.config();
const app = express();

// Needed on Render/Railway so rate limiting sees real client IPs
app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// Rate limiters
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts. Try again in 15 minutes." },
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { message: "Too many messages. Try again later." },
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth/login", loginLimiter);
app.use("/api/contact", (req, res, next) =>
  req.method === "POST" ? contactLimiter(req, res, next) : next()
);

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);

app.use("/api/upload", uploadRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/certificates", certificateRoutes);
// 404 and error handlers
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error(err));