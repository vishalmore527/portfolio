import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, trim: true, default: "" },
    issueDate: { type: String, default: "" }, // "YYYY-MM"
    credentialUrl: { type: String, default: "" },
    fileUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);