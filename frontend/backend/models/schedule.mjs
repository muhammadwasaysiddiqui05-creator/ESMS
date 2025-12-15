import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema(
{
event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
title: { type: String, required: true },
description: String,
speaker: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
location: String,
startTime: { type: Date, required: true },
endTime: { type: Date, required: true },
status: {
type: String,
enum: ["draft", "scheduled", "completed", "canceled"],
default: "draft",
},
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
},
{ timestamps: true }
);

// Optional: Index for faster querying by event + startTime
scheduleSchema.index({ event: 1, startTime: 1 });

export default mongoose.model("Schedule", scheduleSchema);
