import mongoose from "mongoose";

const exhibitorSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    contact: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    booth: { type: String, default: "" },
    products: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("Exhibitor", exhibitorSchema);
