import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Prodetail from "../Smcompo/Paycomp/Prodetail";
import PriceGST from "../Smcompo/Paycomp/PriceGST";
import PayOPT from "../Smcompo/Paycomp/PayOPT";
import RePack from "../Smcompo/RePack";
import { gst,totalAmount } from "../../app/helper/helper";


export default function CartPage({rechargedata}) {


  const searchParams = useSearchParams();
  const [showProDetail, setShowProDetail] = useState(true);

const [gstamount,setGstAmount]=useState(gst(rechargedata?.package_amount));
const total = totalAmount(gstamount, rechargedata?.package_amount);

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
      <div className="p-2 text-white shadow-2xl rounded-xl sm:p-4">
      <h3 className=" bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] py-1 px-2 place-self-center w-full rounded-lg text-sm sm:text-lg font-bold mb-2">Per Session</h3>
      <div className="p-2 space-y-2 text-black bg-white rounded-xl sm:p-4">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Amount</span>
          <span className="text-sm"> {rechargedata?.package_amount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">GST @18%</span>
          <span className="text-sm">{gstamount}</span>
        </div>
        {/* <div className="flex justify-between">
          <span className="text-sm font-medium">SGST @9%</span>
          <span className="text-sm"> 918</span>
        </div> */}
        {/* <div className="flex justify-between">
          <span className="text-sm font-medium">Talking Amount</span>
          <span className="text-sm"> 918</span>
        </div> */}
        <hr />
        <div className="flex justify-between text-lg font-bold">
          <span className="text-sm font-medium">Total Payable Amount</span>
          <span className="text-sm">{total}</span>
        </div>
      </div>
    </div>
        <PayOPT amount={total} />
      </div>
    </div>
  );
}