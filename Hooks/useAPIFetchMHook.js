// /Hooks/useAPIFetchMHook.js
"use client";

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

export const useAPIFetchMHook = (
  mainApiMutation,       // e.g., useGetKalDoshaMutation
  dependentApiMutation,  // e.g., useGetPujaSuggMutation (optional)
  dependentCondition = true,
  dependentFilterId = "",
  extraMutations = []    // ✅ NEW: pass multiple mutation fns here
) => {
  const form = useSelector((state) => state.form);

  const [mainData, setMainData] = useState(null);
  const [dependentData, setDependentData] = useState([]);
  const [extraData, setExtraData] = useState([]); // ✅ NEW
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

const getMain =
  typeof mainApiMutation === "function" ? mainApiMutation()[0] : null;
const getDependent = typeof dependentApiMutation === "function"
  ? dependentApiMutation()[0]
  : null;


  // ✅ prepare extra triggers only once
const extraTriggers = extraMutations
  .map((mutation) => {
    if (typeof mutation === "function") {
      const trigger = mutation()[0];
      return trigger;
    }
    return null;
  })
  .filter(Boolean);

  // Validate payload
  const isValidPayload = (payload) => {
    if (!payload) return false;
    const keys = ["day", "month", "year", "hour", "min", "lat", "lon", "tzone"];
    return keys.every(
      (k) =>
        payload[k] !== undefined &&
        payload[k] !== null &&
        !isNaN(Number(payload[k]))
    );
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

    const fetchData = async () => {
      try {
        let res = null;

        // ✅ handle main API
        if (getMain) {
          res = await getMain(payload).unwrap();
          setMainData(res);
        }

        // ✅ handle dependent API only if trigger exists
        if (getDependent && dependentCondition && res?.present) {
          const depRes = await getDependent(payload).unwrap();
          const filtered =
            depRes?.suggestions?.filter(
              (s) => s.puja_id === dependentFilterId
            ) || [];
          setDependentData(filtered);
        }

        // ✅ handle multiple extra APIs in parallel
        if (extraTriggers.length > 0) {
          const responses = await Promise.all(
            extraTriggers.map((fn) => fn(payload).unwrap())
          );
          setExtraData(responses);
        }
      } catch (err) {
        console.error("API Fetch Error:", err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [JSON.stringify(form)]);

  // ✅ return old + new
  return { mainData, dependentData, extraData, loading, error };
};
