import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";


import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import axios from "axios";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chartType, setChartType] = useState("line");
  const [announcements, setAnnouncements] = useState([]);
  const [usersCount, setUsersCount] = useState(0);
  const [thisMonthUsers, setThisMonthUsers] = useState(0);
  const [userData, setUserData] = useState([]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    fetchAnnouncements();
    fetchUsersAndEvents();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/announcement");
      setAnnouncements(res.data); // ya res.data.announcements

    } catch (err) {
      console.log("Error fetching announcements:", err);
    }
  };

  const fetchUsersAndEvents = async () => {
    try {
      const usersRes = await axios.get("http://localhost:3000/auth/get");
      const allUsers = usersRes.data.users || [];
      setUsersCount(allUsers.length);

      const currentMonth = new Date().getMonth() + 1;
      const monthUsers = allUsers.filter((u) => {
        const created = new Date(u.createdAt);
        return created.getMonth() + 1 === currentMonth;
      });
      setThisMonthUsers(monthUsers.length);

      const eventsRes = await axios.get("http://localhost:3000/api/trending-events");
      const allEvents = eventsRes.data.events || [];

      // Prepare chart data
      const months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul",
        "Aug", "Sep", "Oct", "Nov", "Dec"
      ];
      const chartData = months.map((m, idx) => {
        const monthNumber = idx + 1;
        const usersInMonth = allUsers.filter(
          (u) => new Date(u.createdAt).getMonth() + 1 === monthNumber
        );
        const eventsInMonth = allEvents.filter(
          (e) => new Date(e.createdAt || e.date).getMonth() + 1 === monthNumber
        );
        return {
          month: m,
          Users: usersInMonth.length,
          Events: eventsInMonth.length,
        };
      });

      setUserData(chartData);
    } catch (err) {
      console.log("Error fetching users/events:", err);
    }
  };

  const totalMax = Math.max(usersCount, 50);
  const monthMax = Math.max(thisMonthUsers, 20);

  return (
    <div style={styles.container}>
      <Sidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div style={{ ...styles.mainContent, marginLeft: sidebarOpen ? 220 : 0 }}>
        
        <div style={styles.dashboardWrapper}>
          {/* LEFT COLUMN */}
          <div style={styles.leftColumn}>
            <Card
              title="Total Users"
              value={<CircularProgress value={usersCount} max={totalMax} />}
              bg="#e3f2fd"
              textColor="#000"
            />

            <Card
              title="Welcome Back, Admin"
              value="Budget: $12,400"
              bg="#fff"
              textColor="#000"
            />
          </div>

          {/* CENTER COLUMN */}
          <div style={styles.centerColumn}>
            <div style={styles.summaryRow}>
              <Card
                title="Summary"
                value={`Events: ${userData.reduce((a, b) => a + b.Events, 0)}`}
                bg="#82ca9d"
                textColor="#fff"
              />
              <Card
                title="New Users"
                value={<CircularProgress value={thisMonthUsers} max={monthMax} />}
                bg="#ffc658"
                textColor="#000"
              />
            </div>

            <div style={styles.chartCard}>
              <h3>Events & Users Chart</h3>
              <div style={styles.chartButtons}>
                <button
                  onClick={() => setChartType("line")}
                  style={buttonStyle(chartType === "line", "#8884d8")}
                >
                  Line Chart
                </button>
                <button
                  onClick={() => setChartType("bar")}
                  style={buttonStyle(chartType === "bar", "#82ca9d")}
                >
                  Bar Chart
                </button>
              </div>

              {chartType === "line" ? (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={userData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="Users" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="Events" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={userData}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="Users" fill="#8884d8" />
                    <Bar dataKey="Events" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div style={styles.rightColumn}>
            {announcements.map((item, i) => (
              <GlassCard key={i} title={item.title} desc={item.subtitle || item.desc} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// ===================== COMPONENTS =========================

const CircularProgress = ({ value, max }) => {
  const percentFill = Math.min((value / max) * 100, 100);

  return (
    <div
      style={{
        width: 90,
        height: 90,
        borderRadius: "50%",
        background: `conic-gradient(#4a90e2 ${percentFill * 3.6}deg, #e0e0e0 0deg)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: 70,
          height: 70,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          fontSize: 16,
        }}
      >
        {value}
      </div>
    </div>
  );
};

const Card = ({ title, value, bg, textColor }) => (
  <div style={{ ...styles.card, background: bg, color: textColor }}>
    <h3>{title}</h3>
    <p style={{ fontSize: 24, marginTop: 10 }}>{value}</p>
  </div>
);

const GlassCard = ({ title, desc }) => (
  <div style={styles.glassCard}>
    <h4 style={{ marginBottom: 5, fontWeight: 600 }}>{title}</h4>
    <p style={{ margin: 0, fontSize: 13, color: "#333" }}>{desc}</p>
  </div>
);

// ===================== STYLES =========================
const styles = {
  container: { display: "flex", fontFamily: "Arial, sans-serif" },
  mainContent: { flex: 1, transition: "margin 0.3s" },
  dashboardWrapper: { display: "flex", gap: 20, padding: 20 },
  leftColumn: { flex: "0 0 25%", display: "flex", flexDirection: "column", gap: 20 },
  centerColumn: { flex: "0 0 50%", display: "flex", flexDirection: "column", gap: 20 },
  summaryRow: { display: "flex", gap: 20 },
  rightColumn: { flex: "0 0 25%", display: "flex", flexDirection: "column", gap: 15 },
  chartCard: {
    flex: 1,
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  chartButtons: { marginBottom: 10, display: "flex", gap: 10 },
  card: {
    flex: "1 1 200px",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  glassCard: {
    padding: 15,
    borderRadius: 15,
    background: "rgba(255,255,255,0.25)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.4)",
    color: "#000",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
  },
};

const buttonStyle = (active, color) => ({
  padding: "6px 12px",
  background: active ? color : "#bdbabaff",
  color: active ? "#fff" : "#000",
  border: "none",
  borderRadius: 5,
  cursor: "pointer",
  fontSize: 13,
});
