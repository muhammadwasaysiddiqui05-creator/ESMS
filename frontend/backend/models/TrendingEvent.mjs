import mongoose from "mongoose";

const TrendingEventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    venue: {
      type: String,
      default: "",
      trim: true,
    },
    date: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

const TrendingEvent = mongoose.model("TrendingEvent", TrendingEventSchema);

export default TrendingEvent;
