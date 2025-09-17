"use client";

import { useParams } from "next/navigation";
import Basichart from "@/components/Kundli/Kundliinter/Basichart";
import General from "@/components/Kundli/Kundliinter/Generallife/General";
import Western from "@/components/Kundli/Kundliinter/Western/Western";
import Natal from "@/components/Kundli/Kundliinter/Western/Natal";
import Numero from "@/components/Kundli/Kundliinter/Western/Numero";
import Compatwest from "@/components/Kundli/Kundliinter/Western/Compatwest";
import Solar from "@/components/Kundli/Kundliinter/Western/Solar";
import Lunar from "@/components/Kundli/Kundliinter/Western/Lunar";
import Transit from "@/components/Kundli/Kundliinter/Western/Transit";
import Doshas from "@/components/Kundli/Kundliinter/Kundlidosha/Doshas";
// import Matchkundli from "@/components/Kundli/Kundliinter/Matchkundli/Matchkundli";
import Matchkuinter from "@/components/Kundli/Kundliinter/Matchkundli/Matchkuinter";
import Numerokundli from "@/components/Kundli/Kundliinter/Numerokundli/Numerokundli";
import Myday from "@/components/Kundli/Kundliinter/Myday/Myday";
import Varshaphal from "@/components/Kundli/Kundliinter/Varshaphal/Varshaphal"; 
import Nakshatra from "@/components/Kundli/Kundliinter/Nakshatra/Nakshatra";
import Lalkitab from "@/components/Kundli/Kundliinter/Lalkitab/Lalkitab";
import Sadhesati from "@/components/Kundli/Kundliinter/Sadhesati/Sadhesati";
import Suggestion from "@/components/Kundli/Kundliinter/Suggestion/Suggestion";
import Ascendant from "@/components/Kundli/Kundliinter/Ascendant/Ascendant";
import Gochartransit from "@/components/Kundli/Kundliinter/Gochartransit/Gochartransit";
import Charyogd from "@/components/Kundli/Kundliinter/Charyogdasha/Charyogd";

export default function Kundlipage() {
  const params = useParams();
  const path = (params.comp || []).map((p) => p.toLowerCase());

  const handleSubmit = (formData) => {
    console.log("Submitted data:", formData);
  };

  if (!path || path.length === 0) {
    return <div>Invalid URL structure</div>;
  }

  const kundliinteral = {
    kundlibasic1: <Basichart />,
    generalpred: <General />,
    westernpage: <Western />,
    doshakundli: <Doshas />,
   matchkundli: <Matchkuinter handleSubmit={handleSubmit} />,
    numerokundli: <Numerokundli />,
    mydaytoday: <Myday />,
    varshaphal: <Varshaphal />,
    nakshatra: <Nakshatra />,
    lalkitab: <Lalkitab />,
    sadhesati: <Sadhesati />,
    suggestion: <Suggestion />,
    ascendant: <Ascendant />,
    // gocharphal: <Gochartransit />,
    charyogini: <Charyogd />,
  };

  const westerninter = {
    natalpage: <Natal />,
    numberpage: <Numero />,
    compatwest: <Compatwest />,
    solarwest: <Solar />,
    transitwest: <Transit />,
    lunarwest: <Lunar />,
  };

  const matchkundliinter = {
    matchkundli: <Matchkuinter handleSubmit={handleSubmit} />,
  };

  let Componentrender = null;

  if (path.length === 1) {
    Componentrender = kundliinteral[path[0]];
  } else if (path.length === 2 && path[0] === "westernpage") {
    Componentrender = westerninter[path[1]];
  } else if (path.length === 2 && path[0] === "matchhoro") {
    Componentrender = matchkundliinter[path[1]];
  }

  return (
    <>
      {Componentrender ? (
        Componentrender
      ) : (
        <div className="text-center text-red-600 font-semibold py-10">
          Page not found: <code>{path.join(" / ")}</code>
        </div>
      )}
    </>
  );
}
