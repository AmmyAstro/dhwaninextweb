
"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export function useAPIFetchhook(apiHook) {
  const form = useSelector((state) => state.form);
  const [fetchApi] = apiHook();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!form?.day) return;

    const payload = (({ day, month, year, hour, min, lat, lon, tzone }) => ({
      day,
      month,
      year,
      hour,
      min,
      lat,
      lon,
      tzone,
    }))(form);

    setLoading(true);
    fetchApi(payload)
      .unwrap()
      .then((res) => {
        setData(res);
        setError(null);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [form, fetchApi]);

  return { data, loading, error };
}
