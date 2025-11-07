// src/components/Sidebar.jsx
import React, { useState } from "react";
import dayjs from "dayjs";

const Sidebar = ({ events }) => {
  const [year, setYear] = useState(dayjs().year());
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentMonth = dayjs().month(); // 0 = January

  // Count events for each month
  const getEventCount = (monthIndex) => {
    const month = monthIndex + 1;
    return events.filter((e) => {
      const [y, m] = e.date.split("-").map(Number);
      return y === year && m === month;
    }).length;
  };

  return (
    <div className="bg-gradient-to-b from-purple-500 to-purple-600 text-white w-64 h-screen flex flex-col items-center py-10 shadow-xl">
      {/* Year Header with arrows */}
      <div className="flex items-center justify-between w-40 mb-8 text-purple-100">
        <button
          onClick={() => setYear(year - 1)}
          className="text-2xl px-2 hover:text-white transition"
        >
          &lt;
        </button>

        <h2 className="text-2xl font-semibold">{year}</h2>

        <button
          onClick={() => setYear(year + 1)}
          className="text-2xl px-2 hover:text-white transition"
        >
          &gt;
        </button>
      </div>

      {/* Month List */}
      <ul className="w-full px-8 space-y-2">
        {months.map((month, index) => {
          const count = getEventCount(index);
          return (
            <li
              key={index}
              className={`flex justify-between items-center px-4 py-2 rounded-lg cursor-pointer transition-all duration-300
                ${
                  index === currentMonth
                    ? "bg-purple-400/70 font-semibold shadow-inner text-white"
                    : "hover:bg-purple-400/40 text-purple-100"
                }`}
            >
              <span>{month}</span>
              <span className="text-sm opacity-90">{count > 0 ? count : 0}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
