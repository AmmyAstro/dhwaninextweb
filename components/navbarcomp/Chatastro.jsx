"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";

export default function Chatastro() {
  const [search, setSearch] = useState("");

  const router = useRouter();



  return (
    <section className="relative flex flex-col items-center self-center w-full p-2 sm:p-5">

      <FilterBar
        title="Chat with Astrologer"
        balance={100}
        onRecharge={() => { }}
        onFilter={() => { }}
        onSort={() => { }}
        searchValue={search}
        onSearchChange={e => setSearch(e.target.value)}
        mode="chat" />
      <AstroCCard mode="chat" />
    </section>
  );
}

