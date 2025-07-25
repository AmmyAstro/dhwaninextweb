"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useGetLalKitabMutation } from "@/app/redux/services/astrologyAPI";

export default function Lalkitab() {
  const formInput = useSelector((state) => state.form);

  const [getLalKitab, { data, isLoading, isError }] = useGetLalKitabMutation();

  useEffect(() => {
    if (!formInput) return;

    const { day, month, year, hour, min, lat, lon, tzone } = formInput;

    if (day && month && year && hour && min && lat && lon && tzone) {
      getLalKitab({ day, month, year, hour, min, lat, lon, tzone })
        .unwrap()
        .catch((error) => {
          console.error("Lal Kitab API error:", error);
        });
    }
  }, [formInput, getLalKitab]);

  if (!formInput)
    return (
      <p className="text-center text-gray-400">Waiting for user data...</p>
    );
  if (isLoading)
    return <p className="text-center text-gray-500">Loading Lal Kitab...</p>;
  if (isError || !data)
    return (
      <p className="text-center text-red-500">
        Failed to fetch Lal Kitab data.
      </p>
    );

  // console.log('✅ Lal Kitab API Response:', data);

  return (
    <div className="basic-kundli-charts flex flex-col gap-4 items-center px-4 pb-10">
      <h2 className="text-lg md:text-xl font-bold text-purple-700">
        Lal Kitab Predictions
      </h2>

      <div className="basic-det w-full border rounded-lg shadow-lg p-2 border-purple-100">
        <div className="overflow-x-auto w-[22rem] md:w-full text-[#000] text-xs md:text-sm">
          <div className="basic-box flex flex-col gap-1 w-[40rem] md:w-full">
            <div className="pl-ul grid grid-cols-5 bg-purple-400 rounded-lg px-4 py-2">
              <h5 className="md:text-base text-sm font-semibold">Sign</h5>
              <h5 className="md:text-base text-sm font-semibold">Sign Name</h5>
              <h5 className="md:text-base text-sm font-semibold">Planet </h5>
              <h5 className="md:text-base text-sm font-semibold">
                Planet Small
              </h5>
              <h5 className="md:text-base text-sm font-semibold">
                Planet Degree
              </h5>
            </div>
            {data.map((item, index) => {
              return (
                <div
                  key={`sign-${index}`}
                  className="grid grid-cols-5 bg-purple-200 rounded-lg px-4 py-2 mb-2"
                >
                  <span className="text-sm">{item.sign}</span>
                  <span className="text-sm">{item.sign_name}</span>

                  <span className="text-sm">
                    {item.planet.length > 0 ? (
                      item.planet.join(", ")
                    ) : (
                      <span className="text-gray-400 italic">
                        No planets in this sign
                      </span>
                    )}
                  </span>

                  <span className="text-sm">
                    {item.planet_small.length > 0
                      ? item.planet_small.join(", ")
                      : "—"}
                  </span>

                  <span className="text-sm">
                    {item.planet_degree.length > 0
                      ? item.planet_degree.join(", ")
                      : "—"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="w-full max-w-2xl border rounded-md shadow-sm p-4 bg-white">
      <h3 className="text-lg font-semibold text-purple-800 mb-2">{title}</h3>
      {children.length ? (
        children
      ) : (
        <p className="text-gray-500">No data available.</p>
      )}
    </section>
  );
}
