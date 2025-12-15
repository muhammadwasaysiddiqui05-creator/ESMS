import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
    type: String,
    enum: ["attendee", "exhibitor", "organizer"],
    default: "attendee"
  },

    // 🔥 Add these fields:
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    // bio: { type: String, default: "" },
    profilePic: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
