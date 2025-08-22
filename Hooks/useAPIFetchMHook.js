"use client";

import { useState, useEffect } from "react";

export const useAPIFetchMHook = (
  mainApiMutation,
  form,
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

  const getMain =
    typeof mainApiMutation === "function" ? mainApiMutation()[0] : null;
  const getDependent =
    typeof dependentApiMutation === "function" ? dependentApiMutation()[0] : null;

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
  const payload = form?.formData
    ? {
      day: Number(form.formData.day),
      month: Number(form.formData.month),
      year: Number(form.formData.year),
      hour: Number(form.formData.birthHour),
      min: Number(form.formData.birthMinute),
      lat: Number(form.formData.lat || 0),
      lon: Number(form.formData.lon || 0),
      tzone: Number(form.formData.tzone || 5.5),
    }
    : null;


  useEffect(() => {
    console.log("🔍 useAPIFetchMHook triggered with form:", form);

    if (!isValidPayload(payload)) {
      console.warn("⚠️ Invalid payload → API call skipped:", payload);
      return;
    }

    console.log("✅ Payload valid, proceeding with API call:", payload);
    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        let res = null;

        // Main API call
        if (getMain) {
          console.log("📡 Calling MAIN API with payload:", payload);
          res = await getMain(payload).unwrap();
          console.log("✅ MAIN API response:", res);
          setMainData(res);
        }

        // Dependent API call
        if (getDependent && dependentCondition && res?.present) {
          console.log("📡 Calling DEPENDENT API with payload:", payload);
          const depRes = await getDependent(payload).unwrap();
          console.log("✅ DEPENDENT API response:", depRes);

          const filtered =
            depRes?.suggestions?.filter(
              (s) => s.puja_id === dependentFilterId
            ) || [];

          console.log("✅ Filtered dependent data:", filtered);
          setDependentData(filtered);
        }

        // Extra API calls
        if (extraTriggers.length > 0) {
          console.log("📡 Calling EXTRA APIs with payload:", payload);
          const responses = await Promise.all(
            extraTriggers.map((fn, i) =>
              fn(payload)
                .unwrap()
                .then((r) => {
                  console.log(`✅ EXTRA API[${i}] response:`, r);
                  return r;
                })
            )
          );
          setExtraData(responses);
        }
      } catch (err) {
        console.error("❌ API Fetch Error:", err);
        setError("Failed to fetch data");
      } finally {
        console.log("⏳ API calls finished. Loader off.");
        setLoading(false);
      }
    };

    fetchData();
  }, [JSON.stringify(form)]);

  return { mainData, dependentData, extraData, loading, error };
};
