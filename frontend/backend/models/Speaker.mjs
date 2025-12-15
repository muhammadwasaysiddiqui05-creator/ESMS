import mongoose from "mongoose";

const SpeakerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    designation: { type: String, default: "" },
    company: { type: String, default: "" },
    photo: { type: String, default: "" }, // base64 or URL
  },
  { timestamps: true }
);

export default mongoose.model("Speaker", SpeakerSchema);
