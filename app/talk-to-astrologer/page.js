
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import CallAstrologer from "./CallAstrologer";
import { Suspense } from "react";
import Astroskelton from "@/components/Smcompo/Astroskelton";




export default function Page() {
  return (
    <Suspense fallback={<Astroskelton />}>
      <AstrologerPage />
    </Suspense>
  );
}

 async function AstrologerPage() {
  const page = 1;
  const limit = 24;
  const url = `${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`;


  const res = await fetch(url, { cache: "no-store" });

  const text = await res.text();


  let data;
  try {
    data = JSON.parse(text);
  } catch (err) {

    throw err;
  }

  return <CallAstrologer serverdata={data} />;
}


