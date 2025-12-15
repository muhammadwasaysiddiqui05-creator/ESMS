import React from "react";
import { Doughnut } from "react-chartjs-2";

export default function CircularCount({ count, label }) {
  const data = {
    labels: [],
    datasets: [
      {
        data: [1, 0],  // static values, only circle shape
        backgroundColor: ["#5d3fd3", "#e5e7eb"], 
        borderWidth: 0,
        cutout: "75%", 
      },
    ],
  };

  return (
    <div className="relative w-48 h-48 mx-auto">
      <Doughnut data={data} />

      {/* CENTER COUNT TEXT */}
      <div className="absolute inset-0 flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold">{count}</h2>
        <p className="text-gray-600 text-sm">{label}</p>
      </div>
    </div>
  );
}
