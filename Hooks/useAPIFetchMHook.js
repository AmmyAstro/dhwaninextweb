/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useMemo, useState, useEffect } from "react";

export const useAPIFetchMHook = (
  mainTrigger,
  daUserForm,
  dependentTrigger = null,
  dependentCondition = true,
  dependentFilterId = "",
  extraTriggers = []
) => {
  const [mainData, setMainData] = useState(null);
  const [dependentData, setDependentData] = useState([]);
  const [extraData, setExtraData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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

  // Memoized payload
  const payload = useMemo(() => {
    if (!daUserForm) return null;
    return {
      day: Number(daUserForm.day),
      month: Number(daUserForm.month),
      year: Number(daUserForm.year),
      hour: Number(daUserForm.hour),
      min: Number(daUserForm.min),
      lat: Number(daUserForm.lat || 0),
      lon: Number(daUserForm.lon || 0),
      tzone: Number(daUserForm.tzone || 5.5),
    };
  }, [daUserForm]);

  const stableExtraTriggers = useMemo(() => extraTriggers, [extraTriggers]);

  useEffect(() => {
    if (!isValidPayload(payload)) {
      setMainData(null);
      setDependentData([]);
      setExtraData([]);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        let res = null;

        // Main API call
        if (mainTrigger) {
          res = await mainTrigger(payload).unwrap();
          setMainData(res);
        }

        // Dependent API call
        if (dependentTrigger && dependentCondition && res?.present) {
          const depRes = await dependentTrigger(payload).unwrap();
          const filtered = depRes?.suggestions?.filter(
            (s) => s.puja_id === dependentFilterId
          ) || [];
          setDependentData(filtered);
        }

        // Extra API calls
        if (stableExtraTriggers.length > 0) {
          const responses = await Promise.all(
            stableExtraTriggers.map(async (fn) => {
              try {
                const r = await fn(payload).unwrap();
                return r;
              } catch {
                return null;
              }
            })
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
  }, [mainTrigger, dependentTrigger, dependentCondition, dependentFilterId, payload, stableExtraTriggers]);

  useEffect(() => {
    if (payload) console.log("📤 API Payload:", payload);
  }, [payload]);

  return { mainData, dependentData, extraData, loading, error };
};
