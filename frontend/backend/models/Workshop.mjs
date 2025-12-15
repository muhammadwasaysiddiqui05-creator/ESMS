import mongoose from "mongoose";

const workshopSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    shortDescription: { type: String, required: true },

    speakerName: { type: String, required: true },

    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },

    venueName: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String },

    workshopType: { type: String, enum: ["free", "paid"], required: true },
    price: { type: Number, default: 0 },
    availableSeats: { type: Number, required: true },

    thumbnailImage: { type: String },

    submittedBy: { type: String },
    status: { type: String, default: "pendingApproval" }
  },
  { timestamps: true }
);

const Workshop = mongoose.model("Workshop", workshopSchema);
export default Workshop;
