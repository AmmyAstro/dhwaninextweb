'use client';

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Prodetail from "./Prodetail";
import PriceGST from "./PriceGST";
import PayOPT from "./PayOPT";

export default function CartPage() {
  const searchParams = useSearchParams();
  const [showProDetail, setShowProDetail] = useState(true);

  const selectedPack = {
    name: searchParams.get("pack"),
    price: parseFloat(searchParams.get("price") || 0),
    talktime: parseFloat(searchParams.get("talktime") || 0),
  };

  useEffect(() => {
    const param = searchParams.get("showProDetail");
    if (param === "false") {
      setShowProDetail(false);
    }
  }, [searchParams]);

  return (
    <div className="text-gray-500 lg:w-[70%] w-[100%] md:p-4 p-2 bg-white rounded-xl shadow-md flex flex-col gap-3 my-2 md:my-8">
      <h5 className="sm:text-xl text-base font-semibold bg-purple-400 text-white rounded-full px-15 py-2 place-self-center">
        Shopping Cart Information
      </h5>

      {showProDetail && <Prodetail pack={selectedPack} />}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PriceGST price={selectedPack.price} />
        <PayOPT />
      </div>
    </div>
  );
}
