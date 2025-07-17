"use client";

import { useSelector } from "react-redux";
import Image from "next/image";

export default function Basichart() {
  const { responseData, loading, error } = useSelector((state) => state.kundli);

  return (
    <section className="basichart-section p-4 max-w-4xl mx-auto">
      {loading && (
        <p className="text-center text-purple-500 font-medium">Loading...</p>
      )}

      {error && (
        <p className="text-center text-red-500 font-medium">Error: {error}</p>
      )}

      {responseData && (
        <div className="kundli-result bg-white shadow-lg p-6 rounded-lg text-gray-800">
          <h2 className="text-xl font-bold text-center mb-4">Kundli Report</h2>

          {/* Example: Displaying some fields from response */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <strong>Moon Sign:</strong>{" "}
              {responseData?.moon_sign || "Not available"}
            </div>
            <div>
              <strong>Ascendant:</strong>{" "}
              {responseData?.ascendant || "Not available"}
            </div>
            <div>
              <strong>Name:</strong> {responseData?.name || "Not available"}
            </div>
            <div>
              <strong>Date of Birth:</strong> {responseData?.dob || "N/A"}
            </div>
            {/* Add more fields as needed */}
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Raw Response:</h3>
            <pre className="bg-gray-100 p-4 rounded text-xs overflow-x-auto">
              {JSON.stringify(responseData, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
}
