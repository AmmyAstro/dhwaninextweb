'use client';

import { useParams } from "next/navigation";
import Basichart from "@/components/Kundli/Kundliinter/Basichart";
import General from "@/components/Kundli/Kundliinter/Generallife/General";
import Natal from "@/components/Kundli/Kundliinter/Western/Natal";
import Numero from "@/components/Kundli/Kundliinter/Western/Numero";
import Compatwest from "@/components/Kundli/Kundliinter/Western/Compatwest";
import Solar from "@/components/Kundli/Kundliinter/Western/Solar";
import Lunar from "@/components/Kundli/Kundliinter/Western/Lunar";
import Transit from "@/components/Kundli/Kundliinter/Western/Transit";
import Doshas from "@/components/Kundli/Kundliinter/Kundlidosha/Doshas";
import Matchkuinter from "@/components/Kundli/Kundliinter/Matchkundli/KundliMilanPage";
import Numerokundli from "@/components/Kundli/Kundliinter/Numerokundli/Numerokundli";
import Myday from "@/components/Kundli/Kundliinter/Myday/Myday";
import Varshaphal from "@/components/Kundli/Kundliinter/Varshaphal/Varshaphal"; 
import Nakshatra from "@/components/Kundli/Kundliinter/Nakshatra/Nakshatra";
import Lalkitab from "@/components/Kundli/Kundliinter/Lalkitab/Lalkitab";
import Sadhesati from "@/components/Kundli/Kundliinter/Sadhesati/Sadhesati";
import Suggestion from "@/components/Kundli/Kundliinter/Suggestion/Suggestion";
import Ascendant from "@/components/Kundli/Kundliinter/Ascendant/Ascendant";
import Charyogd from "@/components/Kundli/Kundliinter/Charyogdasha/Charyogd";

export default function Kundlipage() {
  const params = useParams();
  const path = (params.comp || []).map((p) => p.toLowerCase());

  if (!path || path.length === 0) {
    return <div>Invalid URL structure</div>;
  }

  const handleSubmit = (formData) => {
    console.log("Submitted data:", formData);
  };

  // Component references
  const kundliinteral = {
    kundlibasic1: Basichart,
    generalpred: General,
    doshakundli: Doshas, 
    matchkundli: Matchkuinter, 
    numerokundli: Numerokundli,
    mydaytoday: Myday,
    varshaphal: Varshaphal,
    nakshatra: Nakshatra,
    lalkitab: Lalkitab,
    sadhesati: Sadhesati,
    suggestion: Suggestion,
    ascendant: Ascendant,
    charyogini: Charyogd,
  };

  // const westerninter = {
  //   natalpage: Natal,
  //   numberpage: Numero,
  //   compatwest: Compatwest,
  //   solarwest: Solar,
  //   transitwest: Transit,
  //   lunarwest: Lunar,
  // };

  const matchkundliinter = {
    matchkundli: Matchkuinter,
  };

  let ComponentRef = null;
  let componentProps = {}; 

  if (path.length === 1) {
    ComponentRef = kundliinteral[path[0]];
    if (path[0] === "matchkundli") {
      componentProps.handleSubmit = handleSubmit;
    }
  } else if (path.length === 2 && path[0] === "westernpage") {
    ComponentRef = westerninter[path[1]];
  } else if (path.length === 2 && path[0] === "matchhoro") {
    ComponentRef = matchkundliinter[path[1]];
    componentProps.handleSubmit = handleSubmit;
  }

  // ⚡ Render dynamically without causing re-render loop
  return ComponentRef ? (
    <ComponentRef {...componentProps} />
  ) : (
    <div className="text-center text-red-600 font-semibold py-10">
      Page not found: <code>{path.join(" / ")}</code>
    </div>
  );
}
