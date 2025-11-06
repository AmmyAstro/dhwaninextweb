import { Suspense } from "react";
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import ChatAstrologer from "./ChatAstrologer";
import Astroskelton from "@/components/Smcompo/Astroskelton";

export default function astrologerPage() {
  return (
    <Suspense fallback={<Astroskelton />}>
      <AstrologerData />
    </Suspense>
  );
}


 async function AstrologerData() {
  const page = 1;
  const limit = 12;

  const url = `${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`;


  const res = await fetch(url, { cache: "no-store" });

  const text = await res.text();

  if (!res.ok) {
  throw new Error(`HTTP error! Status: ${res.status}`);
}


  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
  
    throw err;
  }

  return <ChatAstrologer serverdata={data} />;
}


