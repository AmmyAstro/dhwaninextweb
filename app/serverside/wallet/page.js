import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";
import RePack from "@/components/Smcompo/RePack";




export default async function WalletPage() {
  const res = await fetch(API_ENDPOINTS.RECHARGE_PACKAGE, {
    cache: "no-store",
  });
const data = await res.json();
console.log("xaXAxZ",data);

 
  return <RePack serverdata={data} />;
}
