import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    techStack: [String],
    imageUrl: String,
    githubUrl: String,
    liveUrl: String,
    featured: { type: Boolean, default: false },
    imageUrl: String,
    images: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);