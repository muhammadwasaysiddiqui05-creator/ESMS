import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "attendee" },

    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    profilePic: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
    },

    // 🔥 Company Info
    companyName: { type: String, default: "" },
    companyAddress: { type: String, default: "" },
    website: { type: String, default: "" },
    companyDesc: { type: String, default: "" },
    industry: { type: String, default: "" },},
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
