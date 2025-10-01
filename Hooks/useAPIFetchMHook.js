"use client";
import { useMemo, useState, useEffect, useRef } from "react";

export const useAPIFetchMHook = (
  mainTrigger,
  daUserForm,
  dependentTrigger = null,
  dependentCondition = true,
  dependentFilterId = "",
  extraTriggersMap = {}
) => {
  const [mainData, setMainData] = useState(null);
  const [dependentData, setDependentData] = useState([]);
  const [extraData, setExtraData] = useState({});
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

  // Use refs to prevent infinite loop
  const mainTriggerRef = useRef(mainTrigger);
  const dependentTriggerRef = useRef(dependentTrigger);
  const extraTriggersRef = useRef(extraTriggersMap);

  useEffect(() => {
    if (!isValidPayload(payload)) {
      setMainData(null);
      setDependentData([]);
      setExtraData({});
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        let res = null;

        // Main API call
        if (mainTriggerRef.current) {
          res = await mainTriggerRef.current(payload).unwrap();
          setMainData(res);
        }

        // Dependent API call
        if (dependentTriggerRef.current && dependentCondition && res?.present) {
          const depRes = await dependentTriggerRef.current(payload).unwrap();
          const filtered =
            depRes?.suggestions?.filter(
              (s) => s.puja_id === dependentFilterId
            ) || [];
          setDependentData(filtered);
        }

        // Extra API calls
        const extraResponses = {};
        const extraKeys = Object.keys(extraTriggersRef.current);

        if (extraKeys.length > 0) {
          const results = await Promise.all(
            extraKeys.map(async (key) => {
              try {
                const r = await extraTriggersRef.current[key](payload).unwrap();
                return { key, data: r };
              } catch (err) {
                console.error(`❌ API Fetch Error for ${key}:`, err);
                return { key, data: null };
              }
            })
          );

          results.forEach(({ key, data }) => {
            if (data !== null) extraResponses[key] = data;
          });

          setExtraData(extraResponses);
        } else {
          setExtraData({});
        }
      } catch (err) {
        console.error("❌ API Fetch Error:", err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [payload, dependentCondition, dependentFilterId]);

  useEffect(() => {
    if (payload) console.log("📤 API Payload:", payload);
  }, [payload]);

  return { mainData, dependentData, extraData, loading, error };
};
