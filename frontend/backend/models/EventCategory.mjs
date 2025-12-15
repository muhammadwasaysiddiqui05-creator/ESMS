import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: null,
  },
  description: {
    type: String,
    default: "",
  },
  venue: {
    type: String,
    default: "",
  },
  date: {
    type: String,
    default: "",
  },
  speakers: {
    type: [String],
    default: [],
  },
});

export default mongoose.model("Category", categorySchema);
