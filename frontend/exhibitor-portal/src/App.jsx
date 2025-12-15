import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Event";
import EventDetail from "./pages/EventDetails";
import Profile from "./pages/Profile";
import Booths from './pages/Booths';
import BoothDetail from './pages/BookingFormModal';
// import BookingForm from './pages/BookingForm';
import ExhibitorContact from './pages/ContactUs';


function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/events"
          element={
            <PrivateRoute>
              <Events />
            </PrivateRoute>
          }
        />
        <Route
          path="/events/:id"
          element={
            <PrivateRoute>
              <EventDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/booths"
          element={
            <PrivateRoute>
              <Booths />
            </PrivateRoute>
          }
        />
        <Route
          path="/booths/:id"
          element={
            <PrivateRoute>
              <BoothDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/Contact"
          element={
            <PrivateRoute>
              <ExhibitorContact />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}
