import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Analytics from "./pages/Analytics";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Users from "./pages/Users";
// import Login from "./pages/Login";
// import Signup from "./pages/signup";
import Messages from "./pages/Messages";
import FloorPlanPage from "./pages/FloorPlanPage";
import AttendeesPage from "./pages/AttendeesPage";
import ExhibitorPage from "./pages/ExhibitorPage";
// import ProfilePage from "./pages/ProfilePage";
import EventSchedule from "./pages/EventSchedule";
// import SpeakerPage from "./pages/SpeakerPage";
// import Announcement from "../src/AddAnnouncement";
// import AddAnnouncement from './pages/Announcement/addannouncement';
import AddAnnouncement from "./pages/addannouncement";
import AnnouncementList from "./pages/AnnouncementList";
import Category from "./pages/category";
import Testimonial from "./pages/Testimonial";
import TrendingEvent from "./pages/trendingevent";
import TeamMember from "./pages/TeamMember";
import Faq from "./pages/Faq";
import BoothBooking from "./pages/Booth";
import ContactAdmin from "./pages/Contact";
import Workshop from "./pages/Workshop";
import AdminBookings from "./pages/bookingFormList";
import SpeakerPage from "./pages/SpeakerPage";
import Profile from "./pages/ProfilePage";
// import Topbar from "./components/Topbar";
// import Workshop from "../../backend/models/Workshop.mjs";

// import AddCategory from "./pages/AddCategory";
// import CategoryList from "./pages/CategoryList";
// import EditAnnouncement from "./pages/EditAnnouncement";
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} />

      {/* Main Content */}
      <div className="flex flex-col flex-1">

        {/* Navbar */}
        <Navbar toggleSidebar={toggleSidebar} />

        {/* Page Content */}
        <main className="p-6 mt-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/event" element={<Events />} />
            <Route path="/user" element={<Users />} />
            <Route path="/announcement" element={<AddAnnouncement />} />
            {/* <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} /> */}
            <Route path="/messages" element={<Messages />} />
            <Route path="analytics" element={ <Analytics/>} />
            <Route path="/floorplan" element={<FloorPlanPage />} />
            <Route path="/attendees" element={<AttendeesPage />} />
            <Route path="/events" element={<EventSchedule />} />
            <Route path="/exhibitors" element={<ExhibitorPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/speaker" element={<SpeakerPage />} />
            <Route path="/announcementlist" element={<AnnouncementList />} />
            <Route path="/category" element={<Category/>} />
            <Route path="/TrendingEvent" element={<TrendingEvent/>} />
            <Route path="/testimonial" element={<Testimonial/>} />
            <Route path="/tammember" element={<TeamMember/>} />
            <Route path="/faq" element={<Faq/>} />
            <Route path="/booth" element={<BoothBooking/>} />
            <Route path="/contact" element={<ContactAdmin/>} />
            <Route path="/booking" element={<AdminBookings/>} />
            <Route path="/workshop" element={<Workshop/>} />
            <Route path="/speaker" element={<SpeakerPage/>} />
            {/* <Route path="/Topbar" element={<Topbar/>} /> */}





          


            {/* <Route path="/addCategory" element={<AddCategory />} /> */}
            {/* <Route path="/categorylist" element={<CategoryList />} /> */}
            {/* <Route path="/editannouncement" element={<EditAnnouncement />} /> */}


          </Routes>
        </main>

      </div>
    </div>
  );
}

export default App;
