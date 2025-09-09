"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";
import AstrowaitPop from "../Smcompo/AstrowaitPop";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useDispatch, useSelector } from "react-redux";



export default function Callastro() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");

  const [showAstrowaitPop, setShowAstrowaitPop] = useState(false);
  const { data = [], loading } = useSelector(
    (state) => state.astrologerReducer
  );
  const filteredData = data.filter((item) =>
    item.full_name.toLowerCase().includes(search.toLowerCase())
  );



  useEffect(() => {

    dispatch(fetchAstrologers());
  }, [dispatch]);



  return (
    <section className="relative flex flex-col items-center self-center w-full p-2  sm:p-5">

      <FilterBar
        title="Talk To Astrologer"
        balance={100}
        onRecharge={() => { }}
        onFilter={() => { }}
        onSort={() => { }}
        searchValue={search}
        onSearchChange={e => setSearch(e.target.value)}
        mode="call"
        openAstrowaitPop={() => setShowAstrowaitPop(true)}
      />
      {showAstrowaitPop && (
        <AstrowaitPop onReject={() => setShowAstrowaitPop(false)} />

      )}


      <AstroCCard mode="call" data={filteredData} loading={loading}  />

    </section>
  );
}
