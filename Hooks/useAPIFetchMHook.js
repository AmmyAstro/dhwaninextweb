"use client";

import { useState, useEffect } from "react";

export const useAPIFetchMHook = (
  mainApiMutation,
  daUserForm,
  dependentApiMutation,
  dependentCondition = true,
  dependentFilterId = "",
  extraMutations = []
) => {
  const [mainData, setMainData] = useState(null);
  const [dependentData, setDependentData] = useState([]);
  const [extraData, setExtraData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getMain = typeof mainApiMutation === "function" ? mainApiMutation()[0] : null;
  const getDependent = typeof dependentApiMutation === "function" ? dependentApiMutation()[0] : null;

  const extraTriggers = extraMutations
    .map((mutation) => (typeof mutation === "function" ? mutation()[0] : null))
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

  const payload = daUserForm
    ? {
        day: Number(daUserForm.day),
        month: Number(daUserForm.month),
        year: Number(daUserForm.year),
        hour: Number(daUserForm.hour),
        min: Number(daUserForm.min),
        lat: Number(daUserForm.lat || 0),
        lon: Number(daUserForm.lon || 0),
        tzone: Number(daUserForm.tzone || 5.5),
      }
    : null;

  useEffect(() => {
    if (!isValidPayload(payload)) {
      console.warn("⚠️ Invalid payload → API call skipped:", payload);
      return;
    }

    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        let res = null;

        // Main API call
        if (getMain) {
          res = await getMain(payload).unwrap();
          setMainData(res);
        }

        // Dependent API call
        if (getDependent && dependentCondition && res?.present) {
          const depRes = await getDependent(payload).unwrap();
          const filtered = depRes?.suggestions?.filter(
            (s) => s.puja_id === dependentFilterId
          ) || [];
          setDependentData(filtered);
        }

        // Extra API calls
        if (extraTriggers.length > 0) {
          const responses = await Promise.all(
            extraTriggers.map((fn) =>
              fn(payload).unwrap().catch(() => null)
            )
          );
          setExtraData(responses.filter(Boolean));
        }
      } catch (err) {
        console.error("❌ API Fetch Error:", err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [JSON.stringify(daUserForm)]);
console.log("📤 API Payloaddddddddddddddddddddddddddddddddddd:", payload);
  return { mainData, dependentData, extraData, loading, error };
};
