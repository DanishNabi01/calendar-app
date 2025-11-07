import React, { useState, useEffect } from "react";
import dayjs from "dayjs";

const Calendar = ({ events, onDateSelect, selectedDate, onDateHover }) => {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const today = dayjs();

  // Calculate month data
  const monthStart = currentDate.startOf("month");
  const monthEnd = currentDate.endOf("month");
  const startDay = monthStart.day();
  const daysInMonth = monthEnd.date();

  // Generate days for calendar grid
  const calendarDays = [];
  for (let i = 0; i < startDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  // Navigation
  const handlePrev = () => setCurrentDate(currentDate.subtract(1, "month"));
  const handleNext = () => setCurrentDate(currentDate.add(1, "month"));

  // Date format key
  const getDateKey = (day) =>
    `${currentDate.year()}-${String(currentDate.month() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-white shadow-lg rounded-3xl p-10 mt-10 w-[750px] h-[650px] transition-all">
      {/* Header */}
      <div className="flex justify-between items-center w-full mb-6">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-600 transition"
        >
          ⬅
        </button>

        <h2 className="text-6xl font-semibold text-purple-600 tracking-wide">
          {currentDate.format("MMMM YYYY")}
        </h2>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-600 transition"
        >
          ➡
        </button>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 w-full text-center text-gray-500 font-medium mb-3">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="py-3 text-lg font-medium">

            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 w-full text-center place-items-center">
        {calendarDays.map((day, idx) => {
          if (!day)
            return <div key={idx} className="w-[60px] h-[60px]"></div>;

          const dateKey = getDateKey(day);
          const isToday =
            today.date() === day &&
            today.month() === currentDate.month() &&
            today.year() === currentDate.year();

          const dayEvents = events.filter((ev) => ev.date === dateKey);

          return (
            <div
              key={idx}
              onMouseEnter={() => onDateHover(dateKey)}
              onMouseLeave={() => onDateHover(null)}
              onClick={() => onDateSelect(dateKey)}
              className={`relative flex items-center justify-center w-[60px] h-[60px] text-lg font-semibold rounded-full cursor-pointer transition-all duration-300

                ${
                  isToday
                    ? "bg-purple-500 text-white shadow-md scale-110"
                    : "hover:bg-purple-100 text-gray-700"
                }`}
            >
              {day}

              {/* Event lines */}
              <div className="absolute bottom-1 flex flex-col items-center gap-0.5">
                {dayEvents.slice(0, 2).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-5 rounded-full ${
                      i === 0 ? "bg-green-400" : "bg-pink-400"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
