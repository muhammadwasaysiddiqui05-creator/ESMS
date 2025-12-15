// import mongoose from "mongoose";

// const eventSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: String,
//     theme: String,
//     location: { type: String, required: true },

//     startDate: { type: Date, required: true },
//     endDate: { type: Date, required: true },

//     capacity: { type: Number, default: 0 },

//     status: {
//       type: String,
//       enum: ["ongoing", "upcoming", "pastevent", "eventschedule"],
//       default: "draft",
//     },

//     createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Event", eventSchema);










import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    theme: String,
    location: { type: String, required: true },

    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },

    capacity: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["ongoing", "upcoming", "pastevent", "eventschedule"],
      default: "draft",
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    booths: [{ type: mongoose.Schema.Types.ObjectId, ref: "Booth" }], // new

  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
