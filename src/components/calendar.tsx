"use client";

import { useState } from "react";

const Calendar = () => {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth()); // 0-11
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const months = [
    "Enero","Febrero","Marzo","Abril","Mayo","Junio",
    "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-100 text-black">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handlePrevMonth}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-black"
        >
          ⬅
        </button>
        <div className="text-lg font-bold text-black">
          {months[month]} {year}
        </div>
        <button
          onClick={handleNextMonth}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300 text-black"
        >
          ➡
        </button>
      </div>

      {/* Grid de días */}
      <div className="grid grid-cols-7 gap-2 text-center text-sm text-gray">
        {["D", "L", "M", "M", "J", "V", "S"].map((d, i) => (
          <div key={`${d}-${i}`} className="font-bold text-black">
            {d}
          </div>
        ))}

        {Array.from({ length: new Date(year, month, 1).getDay() }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
          <div
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`p-2 rounded cursor-pointer ${
              selectedDay === day
                ? "bg-red-500 text-white"
                : "hover:bg-gray-200 text-black"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Día seleccionado */}
      {selectedDay && (
        <div className="mt-4 text-center font-semibold text-black">
          📅 Seleccionaste: {selectedDay} de {months[month]} de {year}
        </div>
      )}
    </div>
  );
};

export default Calendar;
