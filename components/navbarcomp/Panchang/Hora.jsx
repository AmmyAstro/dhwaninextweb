import React, { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";
import { useGetHoraChartMutation } from "@/app/redux/services/astrologyAPI"; 

export default function HoraPage() {
  const [date, setDate] = useState(new Date());
  const [coords, setCoords] = useState({ lat: 28.6139, lon: 77.209 });
  const [getHora, { data: horaData, isLoading }] = useGetHoraChartMutation();

  // Time formatting function
  const formatTime = (time) => {
    if (!time) return "";
    return dayjs(time, "HH:mm").format("hh:mm A");
  };

  // Split into day & night hora
  const splitHora = useMemo(() => {
    if (!horaData?.hora) return { day: [], night: [] };
    return {
      day: horaData.hora.filter((h) => h.type === "day"),
      night: horaData.hora.filter((h) => h.type === "night"),
    };
  }, [horaData]);

  // Get current running hora index
  const getCurrentHoraIndex = (list) => {
    const now = dayjs();
    return list.findIndex((h) => {
      const start = dayjs(h.start, "HH:mm");
      const end = dayjs(h.end, "HH:mm");
      return now.isAfter(start) && now.isBefore(end);
    });
  };

  // Fetch Hora from API
  const fetchHora = (selectedDate) => {
    const params = {
      day: selectedDate.getDate(),
      month: selectedDate.getMonth() + 1,
      year: selectedDate.getFullYear(),
      lat: coords.lat,
      lon: coords.lon,
      tzone: 5.5,
    };
    getHora(params);
  };

  // Change date function
  const changeDate = (offset) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + offset);
    setDate(newDate);
  };

  // On mount — get location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
      });
    }
  }, []);

  // Fetch data whenever coords or date change
  useEffect(() => {
    fetchHora(date);
  }, [coords, date]);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      {/* Navigation */}
      <div className="flex justify-center gap-2 mb-4">
        <button
          className="bg-yellow-400 px-3 py-1 rounded"
          onClick={() => changeDate(-1)}
        >
          ‹ Previous
        </button>
        <button
          className="bg-yellow-400 px-3 py-1 rounded"
          onClick={() => setDate(new Date())}
        >
          Current
        </button>
        <button
          className="bg-yellow-400 px-3 py-1 rounded"
          onClick={() => changeDate(1)}
        >
          Next ›
        </button>
      </div>

      {/* Date Heading */}
      <h2 className="text-center font-bold mb-4">
        {dayjs(date).format("dddd, D MMMM YYYY")}
      </h2>

      {/* Loader */}
      {isLoading && <p className="text-center">Loading...</p>}

      {/* Hora Display */}
      {!isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
          {/* Day Hora */}
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🌞 Day Hora</h3>
            {splitHora.day.map((h, i) => (
              <div
                key={i}
                className={`flex justify-between py-1 px-2 rounded ${
                  i === getCurrentHoraIndex(splitHora.day)
                    ? "bg-yellow-200 font-bold"
                    : ""
                }`}
              >
                <span>{h.planet}</span>
                <span>
                  {formatTime(h.start)} – {formatTime(h.end)}
                </span>
              </div>
            ))}
          </div>

          {/* Night Hora */}
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🌙 Night Hora</h3>
            {splitHora.night.map((h, i) => (
              <div
                key={i}
                className={`flex justify-between py-1 px-2 rounded ${
                  i === getCurrentHoraIndex(splitHora.night)
                    ? "bg-blue-200 font-bold"
                    : ""
                }`}
              >
                <span>{h.planet}</span>
                <span>
                  {formatTime(h.start)} – {formatTime(h.end)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
