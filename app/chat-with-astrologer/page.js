
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import ChatAstrologer from "./ChatAstrologer";


export default async function astrologerPage() {
  const res = await fetch(API_ENDPOINTS.ASTROLOGER_LIST, {
    cache: "no-store",  
  });

  const data = await res.json();

return (
    <ChatAstrologer serverdata={data} /> 
  );
}
