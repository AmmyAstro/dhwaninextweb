"use client";

import { useState, useEffect, useMemo } from "react";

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
        let mainRes = null;

        if (mainTrigger) {
          mainRes = await mainTrigger(payload).unwrap();
          setMainData(mainRes);
        }

        if (dependentTrigger && dependentCondition && mainRes?.present) {
          const depRes = await dependentTrigger(payload).unwrap();
          const filtered =
            depRes?.suggestions?.filter(
              (s) => s.puja_id === dependentFilterId
            ) || [];
          setDependentData(filtered);
        }

        if (extraTriggers.length > 0) {
          const responses = await Promise.all(
            extraTriggers.map((fn) =>
              fn(payload).unwrap().catch(() => null)
            )
          );
          setExtraData(responses.filter(Boolean));
        }
      } catch (err) {
     
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [
    mainTrigger,
    dependentTrigger,
    dependentCondition,
    dependentFilterId,
    payload, 
    extraTriggers,
  ]);

  return { mainData, dependentData, extraData, loading, error };
};
