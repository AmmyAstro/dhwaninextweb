import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Prodetail from "../Smcompo/Paycomp/Prodetail";
import PriceGST from "../Smcompo/Paycomp/PriceGST";
import PayOPT from "../Smcompo/Paycomp/PayOPT";
import RePack from "../Smcompo/RePack";

export default function CartPage() {
  const searchParams = useSearchParams();
  const [showProDetail, setShowProDetail] = useState(true);

  useEffect(() => {
    if (searchParams.get("showProDetail") === "false") {
      setShowProDetail(false);
    }
  }, [searchParams]);

  return (
    <div className="text-gray-500 lg:w-[80%] w-[100%]   md:p-4 p-2 bg-white rounded-xl shadow-md flex flex-col gap-3 my-2 md:my-8 place-self-center">
      {/* <h5 className="py-2 text-base font-semibold text-white bg-purple-400 rounded-full sm:text-xl px-15 place-self-center">Payment Details</h5> */}
      {/* {showProDetail && <Prodetail />} */}

      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <PriceGST />
        <PayOPT />
      </div>
    </div>
  );
}