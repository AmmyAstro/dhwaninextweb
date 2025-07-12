"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";
import AstrowaitPop from "../Smcompo/AstrowaitPop";

export default function Callastro() {
    const [search, setSearch] = useState("");

      const [showAstrowaitPop, setShowAstrowaitPop] = useState(false);

 
  return (
  <section className=" relative p-2 sm:p-5 flex w-full flex-col items-center self-center ">
  
      <FilterBar 
        title="Talk To Astrologer"
      balance={100}
      onRecharge={() => {}}
      onFilter={() => {}}
      onSort={() => {}}
      searchValue={search}
      onSearchChange={e => setSearch(e.target.value)}
      mode="call"
      openAstrowaitPop={() => setShowAstrowaitPop(true)}
    />  
 {showAstrowaitPop && (
        <AstrowaitPop onReject={() => setShowAstrowaitPop(false)} />

             )}
      <AstroCCard  mode="call"/>

    </section>
  );
}
