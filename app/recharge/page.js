import RePack from "./RePack";
import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";

export default async function RechargePage() {
  const res = await fetch(API_ENDPOINTS.RECHARGE_PACKAGE, {
    cache: "no-store",  
  });

  const data = await res.json();

  console.log("zxaZaSZ",1);
return (
    <RePack serverdata={data} /> 
  );
}
