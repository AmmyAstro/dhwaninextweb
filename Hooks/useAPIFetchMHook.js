// /Hooks/useAPIFetchMHook.js
"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

export const useAPIFetchMHook = (
  mainApiMutation,       // e.g., useGetKalDoshaMutation
  dependentApiMutation,  // e.g., useGetPujaSuggMutation (optional)
  dependentCondition = true, // e.g., kalData.present
  dependentFilterId = ""      // e.g., "KAL_SARPA"
) => {
  const form = useSelector((state) => state.form);

  const [mainData, setMainData] = useState(null);
  const [dependentData, setDependentData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [getMain] = mainApiMutation();
  const [getDependent] = dependentApiMutation ? dependentApiMutation() : [null];

  // Validate payload
  const isValidPayload = (payload) => {
    if (!payload) return false;
    const keys = ["day", "month", "year", "hour", "min", "lat", "lon", "tzone"];
    return keys.every((k) => payload[k] !== undefined && payload[k] !== null && !isNaN(Number(payload[k])));
  };

  // Prepare payload
  const payload = form
    ? (({ day, month, year, hour, min, lat, lon, tzone }) => ({
        day: Number(day),
        month: Number(month),
        year: Number(year),
        hour: Number(hour),
        min: Number(min),
        lat: Number(lat),
        lon: Number(lon),
        tzone: Number(tzone),
      }))(form)
    : null;

  useEffect(() => {
    if (!isValidPayload(payload)) return;

    setLoading(true);
    setError(null);

    // Call main API
    getMain(payload)
      .unwrap()
      .then((res) => {
        setMainData(res);

        // Only call dependent API if present and condition passes
        if (dependentApiMutation && dependentCondition && res.present) {
          getDependent(payload)
            .unwrap()
            .then((depRes) => {
              const filtered = depRes?.suggestions?.filter((s) => s.puja_id === dependentFilterId) || [];
              setDependentData(filtered);
              setLoading(false);
            })
            .catch((depErr) => {
              console.error("Dependent API Error:", depErr);
              setError("Failed to load dependent data");
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Main API Error:", err);
        setError("Failed to load main data");
        setLoading(false);
      });
  }, [form]);

  return { mainData, dependentData, loading, error };
};
