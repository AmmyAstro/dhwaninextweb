"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";


// import AstroCCard from "./AstroCCard";


import FilterBar from "@/components/Smcompo/Filter";
import AstroCCard from "@/components/navbarcomp/AstroCCard";
import { useLanguage } from "../context/LangContext";
import { fetchAstrologers, fetchAstrologersSuccess } from "../redux/reducer/astrologer/astrlogerSlice";




export default function ChatAstrologer({serverdata}) {


  
  const {messages : t} = useLanguage();
  const router = useRouter();
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 12;


 

  const { data = {}, loading } = useSelector((state) => state.astrologerReducer);



  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allAstrologers = Array.isArray(data.sortedAstrologers) ? data.sortedAstrologers : [];

   useEffect(()=>{



  },[serverdata,allAstrologers,page])

  const filteredAstrologers = serverdata?.sortedAstrologers.filter((item) =>
    item.full_name?.toLowerCase().includes(search.toLowerCase())
  );



//   const loadAstrologers = useCallback(() => {
//      if (serverdata?.sortedAstrologers && serverdata?.sortedAstrologers?.length > 0) {
//         dispatch(fetchAstrologersSuccess({
//                 sortedAstrologers:serverdata?.sortedAstrologers,
//                 total: serverdata?.total,
//                 page: serverdata?.page,
//               }))
//               setPage(1);
//         return; 
//       }
//   if (!allAstrologers || allAstrologers.length === 0) {
//    dispatch(fetchAstrologers({ page, limit }));
//       }

  
//   }, [dispatch, page,serverdata,allAstrologers]);

  const loadAstrologers = useCallback(() => {
    // ✅ Only first render → use server data
    if (
      page === 1 &&
      serverdata?.sortedAstrologers?.length > 0 &&
      allAstrologers.length === 0
    ) {
      dispatch(
        fetchAstrologersSuccess({
          sortedAstrologers: serverdata.sortedAstrologers,
          total: serverdata.total,
          page: 1,
        })
      );
      return;
    }


    console.log("AasaS");
    // ✅ Pagination → Saga API call
    dispatch(fetchAstrologers({ page, limit }));
  }, [dispatch, page, limit, serverdata, allAstrologers.length]);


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

  return (
    <section className="relative flex flex-col items-center self-center w-full p-2 sm:p-5">
      <FilterBar
        title={t?.astrocard?.headchat || "Chat With Atrologer"}
        balance={100}
        onRecharge={() => {}}
        onFilter={() => {}}
        onSort={() => {}}
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        mode="chat"
      />

      <AstroCCard mode="chat" data={allAstrologers} loading={loading} />
    </section>
  );
}
