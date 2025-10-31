import { API_ENDPOINTS } from "@/app/redux/config/apiConfig";

import axios from "axios";
import ProfileAstro from "./ProfileAstro";


async function getAstrologer(id){



  const response= await fetch(`${API_ENDPOINTS.ASTROLOGER_DETAIL}?astro_id=${id}`,{
      cache: "no-store",
  })


  console.log("server",1);
   if (!response.ok) 
    throw new Error("Failed to fetch server-side review data");
    return response.json();
}

export default async function Page({params}){

  const astroid= params?.id;
   let astrologerdata=[]
  try {

  astrologerdata=await getAstrologer(astroid);




  return <ProfileAstro serverData={astrologerdata}/>
 
    
  } catch (error) {

    console.log("ERROR",error?.message);
    
  }

}









