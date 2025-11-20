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
  const limit = 16;
  const url = `${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP error! Status: ${res.status}, Message: ${errorText}`);
  }

  let data;
  try {
    data = await res.json();
  } catch (err) {
    throw new Error("Failed to parse JSON: " + err.message);
  }

  return <ChatAstrologer serverdata={data} />;
}



