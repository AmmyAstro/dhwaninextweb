"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export function useAPIPujaSeghook(apiHook, triggerCondition, filterId) {
  const form = useSelector((state) => state.form);
  const [fetchApi] = apiHook();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!form?.day || !triggerCondition) return;

    const payload = (({ day, month, year, hour, min, lat, lon, tzone }) => ({
      day, month, year, hour, min, lat, lon, tzone,
    }))(form);

    setLoading(true);
    fetchApi(payload)
      .unwrap()
      .then((res) => {
        const suggestions = res?.suggestions?.filter(
          (s) => s.puja_id === filterId
        ) || [];
        setData(suggestions);
      })
      .catch((err) => console.error("Puja Suggestion API Error:", err))
      .finally(() => setLoading(false));
  }, [form, fetchApi, triggerCondition, filterId]);

  return { data, loading };
}
