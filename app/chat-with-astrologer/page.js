import { Suspense } from "react";
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import ChatAstrologer from "./ChatAstrologer";
import Astroskelton from "@/components/Smcompo/Astroskelton";

// ✅ Streaming SSR with beautiful fallback
export default function astrologerPage() {
  return (
    <Suspense fallback={<Astroskelton />}>
      <AstrologerData />
    </Suspense>
  );
}


 async function AstrologerData() {
  const page = 1;
  const limit = 20;

  const url = `${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`;
  console.log("Fetching from:", url);

  const res = await fetch(url, { cache: "no-store" });

  const text = await res.text();
  console.log("Raw Response (first 300 chars):", text.slice(0, 300));

  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {
    console.error("❌ Not valid JSON. The response was HTML. Check API URL or backend route.");
    throw err;
  }

  return <ChatAstrologer serverdata={data} />;
}


