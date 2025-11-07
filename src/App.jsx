// src/App.jsx
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Calendar from "./components/Calendar";
import EventList from "./components/EventList";
import eventsData from "./events.json";

const App = () => {
  const [selectedDate, setSelectedDate] = useState(null); // when clicked
  const [hoveredDate, setHoveredDate] = useState(null);   // when hovered
  const [events] = useState(eventsData);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64">
        <Sidebar events={events} />

      </div>

      {/* Calendar */}
      <div className="flex-1 flex justify-center items-start p-10">
        <Calendar
          events={events}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          onDateHover={setHoveredDate} // 👈 important connection
        />
      </div>

      {/* Event List (shows hovered date or selected date) */}
      <div className="w-[420px] bg-white border-l shadow-lg p-4">
        <EventList
          events={events}
          selectedDate={hoveredDate || selectedDate} // 👈 hover first, then click
        />
      </div>
    </div>
  );
};

export default App;
