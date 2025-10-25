"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState,useCallback,useRef } from "react";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";
// import AstrowaitPop from "../Smcompo/AstrowaitPop";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "@/app/context/LangContext";


export default function Callastro() {
  const {messages:t} = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 12;

    // const [showAstrowaitPop, setShowAstrowaitPop] = useState(false);

  const { data = {}, loading } = useSelector((state) => state.astrologerReducer);

  const allAstrologers = Array.isArray(data.sortedAstrologers) ? data.sortedAstrologers : [];

  const filteredAstrologers = allAstrologers.filter((item) =>
    item.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  const loadAstrologers = useCallback(() => {
    dispatch(fetchAstrologers({ page, limit }));
  }, [dispatch, page]);

  useEffect(() => {
    loadAstrologers();
  }, [loadAstrologers]);

  useEffect(() => {
    setPage(1);
  }, [search]);


  const debounceTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimeout.current) return;

      debounceTimeout.current = setTimeout(() => {
        debounceTimeout.current = null;

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight;

        const hasMore = allAstrologers.length < (data.total || 0);

        if (nearBottom && !loading && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      }, 200); 
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [allAstrologers.length, data.total, loading]);


  useEffect(() => {

    
  }, [dispatch]);



  return (
    <section className="relative flex flex-col items-center self-center w-full p-2  sm:p-5">

      <FilterBar
        title={t?.astrocard?.headcall || "Talk To Astrologer"}
        balance={100}
        onRecharge={() => { }}
        onFilter={() => { }}
        onSort={() => { }}
        searchValue={search}
      onSearchChange={(e) => setSearch(e.target.value)}
        mode="call"
       
      />
      {/* {showAstrowaitPop && (
        <AstrowaitPop onReject={() => setShowAstrowaitPop(false)} />

      )} */}


      <AstroCCard mode="call" data={filteredAstrologers} loading={loading}  />

    </section>
  );
}
