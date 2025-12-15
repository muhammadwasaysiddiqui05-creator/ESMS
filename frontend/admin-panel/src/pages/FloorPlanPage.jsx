import React, { useState } from "react";

// Mock booth data (10x5 grid)
const initialBooths = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  occupied: false,
  exhibitor: null,
}));

const FloorPlanPage = () => {
  const [booths, setBooths] = useState(initialBooths);
  const [selectedBooth, setSelectedBooth] = useState(null);
  const [exhibitorName, setExhibitorName] = useState("");

  const handleBoothClick = (booth) => {
    setSelectedBooth(booth);
    setExhibitorName(booth.exhibitor || "");
  };

  const assignBooth = () => {
    if (!selectedBooth) return;

    setBooths(
      booths.map((b) =>
        b.id === selectedBooth.id
          ? { ...b, occupied: exhibitorName !== "", exhibitor: exhibitorName }
          : b
      )
    );
    setSelectedBooth(null);
    setExhibitorName("");
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Expo Floor Plan</h1>

      {/* Floor Plan Grid */}
      <div className="grid grid-cols-10 gap-2 mb-6">
        {booths.map((booth) => (
          <div
            key={booth.id}
            onClick={() => handleBoothClick(booth)}
            className={`border rounded-lg h-12 flex items-center justify-center cursor-pointer text-sm font-semibold ${
              booth.occupied
                ? "bg-red-200 border-red-400"
                : "bg-green-200 border-green-400"
            } ${selectedBooth?.id === booth.id ? "ring-4 ring-purple-500" : ""}`}
          >
            {booth.number}
          </div>
        ))}
      </div>

      {/* Booth Assignment Panel */}
      {selectedBooth && (
        <div className="bg-white p-6 rounded-lg shadow w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">
            Assign Exhibitor to Booth {selectedBooth.number}
          </h2>

          <input
            type="text"
            placeholder="Exhibitor Name"
            value={exhibitorName}
            onChange={(e) => setExhibitorName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg mb-4"
          />

          <button
            onClick={assignBooth}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg"
          >
            Assign Booth
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 flex gap-4 items-center">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 bg-green-200 border border-green-400 rounded-lg"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 bg-red-200 border border-red-400 rounded-lg"></div>
          <span>Occupied</span>
        </div>
      </div>
    </div>
  );
};

export default FloorPlanPage;
