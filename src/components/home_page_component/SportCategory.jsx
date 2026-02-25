"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

export default function SportCategory() {
  const [activeSport, setActiveSport] = useState(null);

  const toggleSport = (sport) => {
    setActiveSport(activeSport === sport ? null : sport);
  };

  return (

        <div className="p-10">
            <h1 className="flex items-center gap-2">All Sports  <FaChevronRight/></h1>
             
    <div className="flex items-start justify-center space-x-6">

      {/* FOOTBALL */}
      <div className="relative">
        <button
          onClick={() => toggleSport("football")}
          className="flex items-center gap-2 border border-black bg-emerald-500 text-white px-4 py-2 rounded-md"
        >
          Football
          <FaChevronDown
            className={`transition-transform duration-300 ${
              activeSport === "football" ? "rotate-180" : ""
            }`}
          />
        </button>

        {activeSport === "football" && (
          <div className="absolute mt-2 w-48 bg-white shadow-lg rounded-md border p-2 space-y-1 z-50 text-emerald-400">
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              Premier League
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              La Liga
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              Champions League
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              Serie A
            </button>
          </div>
        )}
      </div>

      {/* BASKETBALL */}
      <div className="relative">
        <button
          onClick={() => toggleSport("basketball")}
          className="flex items-center gap-2 border border-black bg-emerald-500 text-white px-4 py-2 rounded-md"
        >
          Basketball
          <FaChevronDown
            className={`transition-transform duration-300 ${
              activeSport === "basketball" ? "rotate-180" : ""
            }`}
          />
        </button>

        {activeSport === "basketball" && (
          <div className="absolute mt-2 w-48 bg-white shadow-lg rounded-md border p-2 space-y-1 z-50 text-emerald-400">
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              NBA
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              EuroLeague
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              NCAA
            </button>
          </div>
        )}
      </div>

      {/* TENNIS */}
      <div className="relative">
        <button
          onClick={() => toggleSport("tennis")}
          className="flex items-center gap-2 border border-black bg-emerald-500 text-white px-4 py-2 rounded-md"
        >
          Tennis
          <FaChevronDown
            className={`transition-transform duration-300 ${
              activeSport === "tennis" ? "rotate-180" : ""
            }`}
          />
        </button>

        {activeSport === "tennis" && (
          <div className="absolute mt-2 w-48 bg-white shadow-lg rounded-md border p-2 space-y-1 z-50 text-emerald-400">
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              ATP
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              WTA
            </button>
            <button className="block w-full text-left px-3 py-1 hover:bg-gray-100 rounded">
              Grand Slams
            </button>
          </div>
        )}
      </div>

    </div>
    </div>
  );
}
