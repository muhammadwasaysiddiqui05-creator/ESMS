import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.mjs";
import authRoutes from "./routes/authRoutes.mjs";
import eventRouter from './routes/eventRoutes.mjs';
import bookingRoutes from './routes/bookingRoutes.mjs';
import exhibitorRoutes from "./routes/exhibitorRoutes.mjs";
import boothRoutes from "./routes/boothRoutes.mjs";
import bodyParser from "body-parser";
import contactRoutes from "./routes/contactRoutes.mjs";
import faqRoutes from "./routes/faqRoutes.mjs";
import cors from "cors";
import eventCategoryRoutes from './routes/eventCategoryRoutes.mjs'
import testimonialRoutes from "./routes/testimonialRoutes.mjs";
import messageRoutes from "./routes/messageRoutes.mjs";
// import router from "./routes/scheduleRoutes.mjs";
import trendingRoutes from "./routes/trendingRoutes.mjs";
import announcementRoutes from "./routes/announcementRoutes.mjs";
import router from "./routes/scheduleRoutes.mjs";
import teamRoutes from './routes/teammembersRoutes.mjs';
import workshopRoutes from './routes/workshopRoutes.mjs';
import speakerrouter from "./routes/speaker.routes.mjs";
import exhibitorBoothRoutes from "./routes/exhibitorBoothRoutes.mjs";

dotenv.config();

const app = express(); // <-- Initialize app first

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Test route
app.get('/', (_req, res) => {
  res.send('Hello World!');
});

// Routes
app.use("/auth", authRoutes);
// app.use("/schedule", router);
app.use("/api/speakers", speakerrouter);
app.use("/events", eventRouter);
app.use("/api/workshops", workshopRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/exhibitors", exhibitorRoutes);
app.use("/api/booths", boothRoutes);
app.use('/api/bookings', bookingRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/exhibitor-booth", exhibitorBoothRoutes );
app.use("/api/contact", contactRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/category", eventCategoryRoutes);
app.use("/schedule", router);
app.use("/messages", messageRoutes);
app.use("/api/announcement", announcementRoutes);
app.use("/api/trending-events", trendingRoutes);
app.use('/api/teammembers', teamRoutes);
// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB(); // connect to database
});
