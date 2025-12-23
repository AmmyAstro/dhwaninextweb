"use client";

import { useSelector } from "react-redux";
import { fetchGemSuggestion, fetchPujaSuggestion, fetchRudraSuggestion } from "@/app/api/astroapi.server";
import { useEffect, useState } from "react";
import SuggestTabsClient from "./SuggestTabsClient";

export default function SuggestClientWrapper({ hash }) {
  const formData = useSelector((state) => state.daUserForm);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!hash || !formData?.day) return;

    Promise.all([
      fetchPujaSuggestion(formData),
      fetchGemSuggestion(formData),
      fetchRudraSuggestion(formData),
    ]).then(([puja, gem, rudra]) => {
      setData({ puja, gem, rudra });
    });
  }, [hash]);

  if (!hash) return <p>Missing Kundli data</p>;
  if (!formData?.day) return <p>Kundli session expired</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <SuggestTabsClient
      pujaData={data.puja}
      gemData={data.gem}
      rudraData={data.rudra}
    />
  );
}
