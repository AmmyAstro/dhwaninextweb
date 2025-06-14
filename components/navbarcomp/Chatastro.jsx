"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { FaStarHalfAlt, FaLanguage, FaWallet } from "react-icons/fa";
import CustomButton from "../Custom/CustomButton";
import FilterBar from "../Smcompo/Filter";
import AstroCCard from "./AstroCCard";

export default function Chatastro() {
    const [search, setSearch] = useState("");

  const router = useRouter();

  const goToProfille = () => {
    router.push("/homepage/chatAstro/astroprofile");
  };
  const goToReq = () => {
    router.push("/homepage/chatAstro/ccrequest");
  };
  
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
    />
      <AstroCCard mode="chat" /> 
    </section>
  );
}

