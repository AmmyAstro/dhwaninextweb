"use client";
import dynamic from "next/dynamic";

export default dynamic(() => import("../Downapp"), {
  ssr: false,
});
