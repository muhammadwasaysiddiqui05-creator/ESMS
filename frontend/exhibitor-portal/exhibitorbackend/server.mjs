
import express from "express";
import dotenv from "dotenv";
dotenv.config(); // Must be on top

import cors from "cors";
import mongoose from 'mongoose';
import authRoutes from "./routes/authRoutes.mjs";
import bookingRoutes from "./routes/bookingRoutes.mjs";
// app.use("/api/bookings", bookingRoutes);
import boothRoutes from "./routes/boothRoutes.mjs";
import eventRoutes from "./routes/eventRoutes.mjs";
import contactRoutes from "./routes/contactRoutes.mjs";
const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/bookings', bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/booths", boothRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/contact", contactRoutes);

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error("Error: MONGODB_URI not defined in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB Connected Successfully");
}

main().catch(err => console.error(err));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
