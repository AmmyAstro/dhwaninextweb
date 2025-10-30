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

  const res = await fetch(`${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`, {
    cache: "no-store", 
  });

  const data = await res.json();

  return <ChatAstrologer serverdata={data} />;
}
