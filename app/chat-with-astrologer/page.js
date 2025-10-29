
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import ChatAstrologer from "./ChatAstrologer";


export default async function astrologerPage() {
  const page=1;
  const limit = 20;
  const res = await fetch(`${API_ENDPOINTS.ASTROLOGER_LIST}?page=${page}&limit=${limit}`, {
    cache: "no-store",  
  });

  const data = await res.json();


  console.log("1",data);

return (
    <ChatAstrologer serverdata={data} /> 
  );
}
