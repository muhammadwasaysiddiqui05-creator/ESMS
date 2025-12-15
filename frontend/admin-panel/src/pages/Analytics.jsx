// import React from "react";
// import { Bar, Pie } from "react-chartjs-2";
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from "chart.js";

// ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

// // Mock Data
// const summary = {
//   attendees: 450,
//   exhibitors: 30,
//   events: 12,
//   sessions: 40,
// };

// const boothTrafficData = {
//   labels: ["A1", "A2", "B1", "B2", "C1", "C2"],
//   datasets: [
//     {
//       label: "Visitors",
//       data: [120, 90, 150, 80, 60, 110],
//       backgroundColor: "rgba(124, 58, 237, 0.7)", // purple
//     },
//   ],
// };

// const sessionPopularityData = {
//   labels: ["Tech Talks", "Workshops", "Networking", "Keynote"],
//   datasets: [
//     {
//       label: "Popularity",
//       data: [120, 80, 60, 90],
//       backgroundColor: [
//         "rgba(124, 58, 237, 0.7)",
//         "rgba(99, 102, 241, 0.7)",
//         "rgba(139, 92, 246, 0.7)",
//         "rgba(168, 85, 247, 0.7)",
//       ],
//     },
//   ],
// };

// const topExhibitors = [
//   { company: "Tech World", visitors: 120 },
//   { company: "Smart Gadgets", visitors: 95 },
//   { company: "Future Devices", visitors: 80 },
//   { company: "ExpoTech", visitors: 70 },
// ];

// const Analytics = () => {
//   return (
//     <div className="p-8 w-full min-h-screen bg-gray-100">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Analytics Dashboard</h1>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//         <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
//           <p className="text-gray-500">Total Attendees</p>
//           <p className="text-2xl font-bold text-purple-700">{summary.attendees}</p>
//         </div>
//         <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
//           <p className="text-gray-500">Total Exhibitors</p>
//           <p className="text-2xl font-bold text-purple-700">{summary.exhibitors}</p>
//         </div>
//         <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
//           <p className="text-gray-500">Total Events</p>
//           <p className="text-2xl font-bold text-purple-700">{summary.events}</p>
//         </div>
//         <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
//           <p className="text-gray-500">Total Sessions</p>
//           <p className="text-2xl font-bold text-purple-700">{summary.sessions}</p>
//         </div>
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-lg shadow">
//           <h2 className="text-xl font-semibold text-gray-800 mb-4">Booth Traffic</h2>
//           <Bar data={boothTrafficData} />
//         </div>
//         <div className="bg-white p-6 rounded-lg shadow">
//           <h2 className="text-xl font-semibold text-gray-800 mb-4">Session Popularity</h2>
//           <Pie data={sessionPopularityData} />
//         </div>
//       </div>

//       {/* Top Exhibitors Table */}
//       <div className="bg-white p-6 rounded-lg shadow">
//         <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Exhibitors</h2>
//         <table className="min-w-full table-auto border-collapse">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="px-4 py-2 text-left text-gray-600">Company</th>
//               <th className="px-4 py-2 text-left text-gray-600">Visitors</th>
//             </tr>
//           </thead>
//           <tbody>
//             {topExhibitors.map((ex) => (
//               <tr key={ex.company} className="border-b">
//                 <td className="px-4 py-2">{ex.company}</td>
//                 <td className="px-4 py-2">{ex.visitors}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Analytics;




import React, { useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Analytics = () => {
  // Dynamic State
  const [summary, setSummary] = useState({
    attendees: 450,
    exhibitors: 30,
    events: 12,
    sessions: 40,
  });

  const [boothTrafficData, setBoothTrafficData] = useState({
    labels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    datasets: [
      {
        label: "Visitors",
        data: [120, 90, 150, 80, 60, 110],
        backgroundColor: "rgba(124, 58, 237, 0.7)", // purple
      },
    ],
  });

  const [sessionPopularityData, setSessionPopularityData] = useState({
    labels: ["Tech Talks", "Workshops", "Networking", "Keynote"],
    datasets: [
      {
        label: "Popularity",
        data: [120, 80, 60, 90],
        backgroundColor: [
          "rgba(124, 58, 237, 0.7)",
          "rgba(99, 102, 241, 0.7)",
          "rgba(139, 92, 246, 0.7)",
          "rgba(168, 85, 247, 0.7)",
        ],
      },
    ],
  });

  const [topExhibitors, setTopExhibitors] = useState([
    { company: "Tech World", visitors: 120 },
    { company: "Smart Gadgets", visitors: 95 },
    { company: "Future Devices", visitors: 80 },
    { company: "ExpoTech", visitors: 70 },
  ]);

  // Function to dynamically update data
  const updateData = () => {
    setSummary({
      attendees: 500,
      exhibitors: 35,
      events: 15,
      sessions: 50,
    });

    setBoothTrafficData({
      labels: ["A1", "A2", "B1", "B2", "C1", "C2"],
      datasets: [
        {
          label: "Visitors",
          data: [130, 100, 160, 90, 70, 120],
          backgroundColor: "rgba(124, 58, 237, 0.7)",
        },
      ],
    });

    setSessionPopularityData({
      labels: ["Tech Talks", "Workshops", "Networking", "Keynote"],
      datasets: [
        {
          label: "Popularity",
          data: [140, 100, 80, 110],
          backgroundColor: [
            "rgba(124, 58, 237, 0.7)",
            "rgba(99, 102, 241, 0.7)",
            "rgba(139, 92, 246, 0.7)",
            "rgba(168, 85, 247, 0.7)",
          ],
        },
      ],
    });

    setTopExhibitors([
      { company: "Tech World", visitors: 150 },
      { company: "Smart Gadgets", visitors: 120 },
      { company: "Future Devices", visitors: 100 },
      { company: "ExpoTech", visitors: 80 },
    ]);
  };

  return (
    <div className="p-8 w-full min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Analytics Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <p className="text-gray-500">Total Attendees</p>
          <p className="text-2xl font-bold text-purple-700">{summary.attendees}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <p className="text-gray-500">Total Exhibitors</p>
          <p className="text-2xl font-bold text-purple-700">{summary.exhibitors}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <p className="text-gray-500">Total Events</p>
          <p className="text-2xl font-bold text-purple-700">{summary.events}</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center">
          <p className="text-gray-500">Total Sessions</p>
          <p className="text-2xl font-bold text-purple-700">{summary.sessions}</p>
        </div>
      </div>

      {/* Button to Update Data */}
      <button onClick={updateData} className="bg-purple-600 text-white px-6 py-2 rounded-lg">
        Update Data
      </button>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Booth Traffic</h2>
          <Bar data={boothTrafficData} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Session Popularity</h2>
          <Pie data={sessionPopularityData} />
        </div>
      </div>

      {/* Top Exhibitors Table */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Exhibitors</h2>
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left text-gray-600">Company</th>
              <th className="px-4 py-2 text-left text-gray-600">Visitors</th>
            </tr>
          </thead>
          <tbody>
            {topExhibitors.map((ex) => (
              <tr key={ex.company} className="border-b">
                <td className="px-4 py-2">{ex.company}</td>
                <td className="px-4 py-2">{ex.visitors}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;
