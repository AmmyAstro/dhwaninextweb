"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";

export default function Callastro() {
    const [search, setSearch] = useState("");

 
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
    />

  

      <AstroCCard  mode="call"/>

    </section>
  );
}
