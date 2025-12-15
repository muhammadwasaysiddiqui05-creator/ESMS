import React, { useEffect, useState } from "react";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";
import axios from "axios";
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

export default function Dashboard() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const [usersCount, setUsersCount] = useState(0);
  const [thisMonthUsers, setThisMonthUsers] = useState(0);
  const [chartType, setChartType] = useState("line");
  const [chartData, setChartData] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetchUsersAndEvents();
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/announcement",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnnouncements(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsersAndEvents = async () => {
    try {
      const usersRes = await axios.get(
        "http://localhost:3000/auth/get",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const users = usersRes.data.users || [];
      setUsersCount(users.length);

      const currentMonth = new Date().getMonth();
      setThisMonthUsers(
        users.filter(
          (u) => new Date(u.createdAt).getMonth() === currentMonth
        ).length
      );

      const eventsRes = await axios.get(
        "http://localhost:3000/api/trending-events",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const events = eventsRes.data.events || [];

      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

      const data = months.map((m, i) => ({
        month: m,
        Users: users.filter(u => new Date(u.createdAt).getMonth() === i).length,
        Events: events.filter(e =>
          new Date(e.createdAt || e.date).getMonth() === i
        ).length,
      }));

      setChartData(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#fdf6ff" }}>
        <Navbar userName={user?.name} />

        <div style={{ padding: 24 }}>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>
            Dashboard
          </h1>

          {/* TOP STATS */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <StatCard title="Total Users" value={usersCount} />
            <StatCard title="New Users (This Month)" value={thisMonthUsers} />
            <StatCard
              title="Total Events"
              value={chartData.reduce((a, b) => a + b.Events, 0)}
            />
          </div>

          {/* CHART */}
          <div style={chartCard}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3>Users & Events</h3>
              <div>
                <button
                  style={chartBtn(chartType === "line")}
                  onClick={() => setChartType("line")}
                >
                  Line
                </button>
                <button
                  style={chartBtn(chartType === "bar")}
                  onClick={() => setChartType("bar")}
                >
                  Bar
                </button>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={260}>
              {chartType === "line" ? (
                <LineChart data={chartData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="Users" stroke="#6b21a8" strokeWidth={2} />
                  <Line dataKey="Events" stroke="#a855f7" strokeWidth={2} />
                </LineChart>
              ) : (
                <BarChart data={chartData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="Users" fill="#6b21a8" />
                  <Bar dataKey="Events" fill="#a855f7" />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* ANNOUNCEMENTS */}
          <div style={{ marginTop: 24 }}>
            <h3>Announcements</h3>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {announcements.map((a, i) => (
                <div key={i} style={announcementCard}>
                  <h4>{a.title}</h4>
                  <p>{a.subtitle || a.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value }) => (
  <div style={{
    flex: "1 1 220px",
    background: "#fff",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 12px rgba(107,33,168,0.1)",
  }}>
    <h4 style={{ color: "#4b5563" }}>{title}</h4>
    <h2 style={{ color: "#6b21a8", fontSize: 32 }}>{value}</h2>
  </div>
);

/* ================= STYLES ================= */

const chartCard = {
  marginTop: 24,
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 4px 12px rgba(107,33,168,0.1)",
};

const chartBtn = (active) => ({
  padding: "6px 12px",
  marginLeft: 6,
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
  background: active ? "#6b21a8" : "#e9d5ff",
  color: active ? "#fff" : "#4b5563",
});

const announcementCard = {
  flex: "1 1 250px",
  background: "#fff",
  padding: 16,
  borderRadius: 10,
  boxShadow: "0 4px 10px rgba(107,33,168,0.08)",
};






// import React, { useEffect, useState } from "react";
// import Sidebar from "../component/Sidebar";
// import Navbar from "../component/Navbar";
// import axios from "axios";
// import {
//   LineChart,
//   Line,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function Dashboard() {
//   const token = localStorage.getItem("token");

//   const [usersCount, setUsersCount] = useState(0);
//   const [thisMonthUsers, setThisMonthUsers] = useState(0);
//   const [chartType, setChartType] = useState("line");
//   const [chartData, setChartData] = useState([]);
//   const [announcements, setAnnouncements] = useState([]);

//   useEffect(() => {
//     fetchUsersAndEvents();
//     fetchAnnouncements();
//   }, []);

//   const fetchAnnouncements = async () => {
//     try {
//       const res = await axios.get("http://localhost:3000/api/announcement", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setAnnouncements(res.data || []);
//     } catch (err) {
//       console.error("Announcement error", err);
//     }
//   };

//   const fetchUsersAndEvents = async () => {
//     try {
//       const usersRes = await axios.get("http://localhost:3000/auth/get", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       const users = usersRes.data.users || [];
//       setUsersCount(users.length);

//       const currentMonth = new Date().getMonth();
//       const monthUsers = users.filter(
//         (u) => new Date(u.createdAt).getMonth() === currentMonth
//       );
//       setThisMonthUsers(monthUsers.length);

//       const eventsRes = await axios.get(
//         "http://localhost:3000/api/trending-events",
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       const events = eventsRes.data.events || [];

//       const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

//       const data = months.map((m, i) => ({
//         month: m,
//         Users: users.filter(u => new Date(u.createdAt).getMonth() === i).length,
//         Events: events.filter(e => new Date(e.createdAt || e.date).getMonth() === i).length,
//       }));

//       setChartData(data);
//     } catch (err) {
//       console.error("Dashboard data error", err);
//     }
//   };

//   return (
//     <div style={{ display: "flex", height: "100vh" }}>
//       <Sidebar />

//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <Navbar />

//         <div style={{ flex: 1, padding: 24, background: "#fdf6ff" }}>
//           <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>
//             Dashboard
//           </h1>

//           {/* TOP CARDS */}
//           <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
//             <StatCard title="Total Users" value={usersCount} />
//             <StatCard title="New Users (This Month)" value={thisMonthUsers} />
//             <StatCard
//               title="Total Events"
//               value={chartData.reduce((a, b) => a + b.Events, 0)}
//             />
//           </div>

//           {/* CHART */}
//           <div style={chartCard}>
//             <div style={{ display: "flex", justifyContent: "space-between" }}>
//               <h3 style={{ color: "#4b5563" }}>Users & Events</h3>
//               <div>
//                 <button
//                   style={chartBtn(chartType === "line")}
//                   onClick={() => setChartType("line")}
//                 >
//                   Line
//                 </button>
//                 <button
//                   style={chartBtn(chartType === "bar")}
//                   onClick={() => setChartType("bar")}
//                 >
//                   Bar
//                 </button>
//               </div>
//             </div>

//             <ResponsiveContainer width="100%" height={260}>
//               {chartType === "line" ? (
//                 <LineChart data={chartData}>
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line dataKey="Users" stroke="#6b21a8" strokeWidth={2} />
//                   <Line dataKey="Events" stroke="#a855f7" strokeWidth={2} />
//                 </LineChart>
//               ) : (
//                 <BarChart data={chartData}>
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="Users" fill="#6b21a8" />
//                   <Bar dataKey="Events" fill="#a855f7" />
//                 </BarChart>
//               )}
//             </ResponsiveContainer>
//           </div>

//           {/* ANNOUNCEMENTS */}
//           <div style={{ marginTop: 24 }}>
//             <h3 style={{ marginBottom: 12 }}>Announcements</h3>
//             <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
//               {announcements.map((a, i) => (
//                 <div key={i} style={announcementCard}>
//                   <h4>{a.title}</h4>
//                   <p>{a.subtitle || a.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// /* ===================== COMPONENTS ===================== */

// const StatCard = ({ title, value }) => (
//   <div
//     style={{
//       flex: "1 1 220px",
//       background: "#fff",
//       padding: 20,
//       borderRadius: 12,
//       boxShadow: "0 4px 12px rgba(107,33,168,0.1)",
//     }}
//   >
//     <h4 style={{ color: "#4b5563" }}>{title}</h4>
//     <h2 style={{ color: "#6b21a8", fontSize: 32 }}>{value}</h2>
//   </div>
// );

// /* ===================== STYLES ===================== */

// const chartCard = {
//   marginTop: 24,
//   background: "#fff",
//   padding: 20,
//   borderRadius: 12,
//   boxShadow: "0 4px 12px rgba(107,33,168,0.1)",
// };

// const chartBtn = (active) => ({
//   padding: "6px 12px",
//   marginLeft: 6,
//   borderRadius: 6,
//   border: "none",
//   cursor: "pointer",
//   background: active ? "#6b21a8" : "#e9d5ff",
//   color: active ? "#fff" : "#4b5563",
// });

// const announcementCard = {
//   flex: "1 1 250px",
//   background: "#fff",
//   padding: 16,
//   borderRadius: 10,
//   boxShadow: "0 4px 10px rgba(107,33,168,0.08)",
// };
