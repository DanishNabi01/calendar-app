// src/components/EventList.jsx
import React from "react";

const EventList = ({ events, selectedDate }) => {
  const filteredEvents = events.filter((ev) => ev.date === selectedDate);

  return (
    <div className="p-6 h-full">
      <h2 className="text-lg font-semibold text-purple-600 mb-4">
        {selectedDate
          ? `Events on ${selectedDate}`
          : "Hover or click a date to see events"}
      </h2>

      {filteredEvents.length > 0 ? (
        filteredEvents.map((event, index) => (
          <div
            key={index}
            className="mb-3 p-3 bg-purple-50 border-l-4 border-purple-400 rounded shadow-sm"
          >
            <h3 className="font-semibold text-gray-800">{event.title}</h3>
            <p className="text-sm text-gray-600">
              {event.time} • {event.duration}
            </p>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-sm">No events for this day.</p>
      )}
    </div>
  );
};

export default EventList;
