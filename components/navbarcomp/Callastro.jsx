"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "@/app/context/LangContext";

export default function Callastro() {
  const { messages: t } = useLanguage();
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("expHigh");
  const [page, setPage] = useState(1);
  const limit = 12;
  const debounceTimeout = useRef(null);

  const { data = {}, loading } = useSelector((state) => state.astrologerReducer);

  const allAstrologers = Array.isArray(data.sortedAstrologers) ? data.sortedAstrologers : [];

  // -----------------------------
  //  SORT & FILTER ASTROLOGERS
  // -----------------------------
const filteredAstrologers = useMemo(() => {
  let filtered = allAstrologers.filter((astro) =>
    astro.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  const sortMap = {
    expHigh: (a, b) => b.experience - a.experience,
    expLow: (a, b) => a.experience - b.experience,
    priceHigh: (a, b) => b.price_per_min - a.price_per_min,
    priceLow: (a, b) => a.price_per_min - b.price_per_min,
    ratingHigh: (a, b) => b.rating - a.rating,
    ratingLow: (a, b) => a.rating - b.rating,
  };

  if (sortMap[sortType]) filtered = [...filtered].sort(sortMap[sortType]);

  return filtered;
}, [allAstrologers, search, sortType]);

  // -----------------------------
  //  FETCH ASTROLOGERS
  // -----------------------------
  const loadAstrologers = useCallback(() => {
    dispatch(fetchAstrologers({ page, limit }));
  }, [dispatch, page]);

  useEffect(() => {
    loadAstrologers();
  }, [loadAstrologers]);

  // reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // -----------------------------
  //  INFINITE SCROLL
  // -----------------------------
  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimeout.current) return;

      debounceTimeout.current = setTimeout(() => {
        debounceTimeout.current = null;

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100; // buffer 100px

        const hasMore = allAstrologers.length < (data.total || 0);

        if (nearBottom && !loading && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      }, 200);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [allAstrologers.length, data.total, loading]);

  // -----------------------------
  //  HANDLE SORT CHANGE
  // -----------------------------
  const handleSortChange = (id) => {
    setSortType(id);
  };

  return (
    <section className="relative flex flex-col items-center self-center w-full p-2 sm:p-5">
      <FilterBar
        title={t?.astrocard?.headcall || "Talk To Astrologer"}
        balance={100}
        onRecharge={() => {}}
        onFilter={() => {}}
        onSort={() => {}}
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        mode="call"
        onSortChnage={handleSortChange} 
      />

      <AstroCCard mode="call" data={filteredAstrologers} loading={loading} />
    </section>
  );
}
