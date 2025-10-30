"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import FilterBar from "@/components/Smcompo/Filter";
import AstroCCard from "@/components/navbarcomp/AstroCCard";
import { useLanguage } from "../context/LangContext";
import {
  fetchAstrologers,
  fetchAstrologersSuccess,
} from "../redux/reducer/astrologer/astrlogerSlice";

export default function ChatAstrologer({ serverdata }) {
  const { messages: t } = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data = {}, loading } = useSelector(
    (state) => state.astrologerReducer
  );

  const allAstrologers = Array.isArray(data.sortedAstrologers)
    ? data.sortedAstrologers
    : [];

  // ✅ 1. Hydrate Redux once from SSR
  useEffect(() => {
    if (
      serverdata?.sortedAstrologers?.length > 0 &&
      allAstrologers.length === 0
    ) {
      dispatch(
        fetchAstrologersSuccess({
          sortedAstrologers: serverdata?.sortedAstrologers,
          total: serverdata?.total,
          page: 1,
        })
      );
    }
  }, [dispatch, serverdata, allAstrologers.length]);

  // ✅ 2. Fetch new astrologers for next pages only
  useEffect(() => {
    if (page > 1) {
      dispatch(fetchAstrologers({ page, limit }));
    }
  }, [dispatch, page, limit]);

  // ✅ 3. Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // ✅ 4. Infinite scroll (throttled)
  const debounceTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimeout.current) return;

      debounceTimeout.current = setTimeout(() => {
        debounceTimeout.current = null;

        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 100;

        const hasMore = allAstrologers.length < (data.total || 0);

        if (nearBottom && !loading && hasMore) {
          setPage((prev) => prev + 1);
        }
      }, 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [allAstrologers.length, data.total, loading]);

  return (
    <section className="relative flex flex-col items-center self-center w-full p-2 sm:p-5">
      <FilterBar
        title={t?.astrocard?.headchat || "Chat With Astrologer"}
        balance={100}
        onRecharge={() => {}}
        onFilter={() => {}}
        onSort={() => {}}
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        mode="chat"
      />



      <AstroCCard mode="chat" data={filteredAstrologers} loading={loading} />
    </section>
  );
}
