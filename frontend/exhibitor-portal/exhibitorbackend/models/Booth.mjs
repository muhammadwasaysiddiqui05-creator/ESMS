// import mongoose from "mongoose";

// const boothSchema = new mongoose.Schema(
//   {
//     boothNumber: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     size: {
//       type: String,
//       required: true,
//     },
//     location: {
//       type: String,
//       required: true,
//     },
//     products: {
//       type: [String],
//       default: [],
//     },
//     services: {
//       type: [String],
//       default: [],
//     },
//     staff: {
//       type: [String],
//       default: [],
//     },
//     status: {
//       type: String,
//       enum: ["available", "reserved", "occupied"],
//       default: "available",
//     },
//     allocatedTo: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       default: null, // only attendee
//     },
//   },
//   { timestamps: true }
// );

// const Booth = mongoose.model("Booth", boothSchema);
// export default Booth;


// import mongoose from "mongoose";

// const elementSchema = new mongoose.Schema({
//   type: { type: String, enum: ["table", "chair", "shelf", "screen", "banner"] },
//   position: { x: Number, y: Number },
//   width: Number,
//   height: Number
// });

// const boothSchema = new mongoose.Schema({
//   boothNumber: { type: String, unique: true }, // Unique booth number
//   name: { type: String, required: true },
//   size: { type: String, enum: ["3x3", "4x4", "6x6"], required: true },
//   elements: [elementSchema],
//   bookedDates: [{ type: Date }], // Track booked dates
//   createdAt: { type: Date, default: Date.now }
// });

// const Booth = mongoose.model("Booth", boothSchema);
// export default Booth;






import mongoose from "mongoose";

const elementSchema = new mongoose.Schema({
  type: { type: String, enum: ["table", "chair", "shelf", "screen", "banner"] },
  position: { x: Number, y: Number },
  width: Number,
  height: Number
});

const boothSchema = new mongoose.Schema({
  boothNumber: { type: String, unique: true }, // Unique booth number
  name: { type: String, required: true },
  size: { type: String, enum: ["3x3", "4x4", "6x6"], required: true },
  elements: [elementSchema],
  bookedDates: [{ type: Date }], // Track booked dates

  // 🔥 Approval workflow
  exhibitor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },

  createdAt: { type: Date, default: Date.now }
});

const Booth = mongoose.model("Booth", boothSchema);
export default Booth;
