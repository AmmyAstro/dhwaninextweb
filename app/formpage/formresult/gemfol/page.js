import { fetchGemSuggestion } from "@/app/api/astroapi.server";
import { decodeKundliHash } from "@/utils/kundliHash";
import Gemsuggest from "../../../inKundli/getKundlipage/suggestions/gem/Gemsuggest"

export default async function Page({ params, searchParams }) {
  const { slug } = params;
  console.log("ppppppppopopopopopo",searchParams);
    console.log("cccccccccccccccccccccccccccccccc",searchParams.hash);

  


    const {hash}=searchParams;

 console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",hash);


  if (!hash) {
    return <p className="text-center">Missing Kundli data</p>;
  }



  console.log("ghghghghghhhghhg",hash);
  
  
  const formData = decodeKundliHash(hash);
console.log("klkllklklklklkllklklk",formData);

  if (!formData) {
    return <p className="text-center">Invalid or expired link</p>;
  }
console.log("klkllklklklklkllklklk",formData);

  const gemData = await fetchGemSuggestion(formData);

  if (!gemData) {
    return (
      <p className="text-center text-red-500">
        Failed to load gemstone suggestions.
      </p>
    );
  }


  return <Gemsuggest gemData={gemData} />;
}
