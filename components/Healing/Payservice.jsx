import Image from "next/image";
import { useState } from "react";

export default function CartPage({ initialQty = 1, totalQuantity = 10 }) {
    const [qty, setQty] = useState(initialQty);
   const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
  const minusQty = () => {
    if (qty > 1) setQty(qty - 1);
  };

  const plusQty = () => {
    if (qty < totalQuantity) setQty(qty + 1);
  };

  return (
    <div className="text-gray-500 lg:w-[70%] w-[100%]  md:p-4 p-2 bg-white rounded-xl shadow-md flex flex-col gap-3 my-2 md:my-5">
      <h5 className="sm:text-lg text-base  font-semibold place-self-center">Shopping Cart Information</h5>
      <div className="border border-gray-200 rounded-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between bg-gray-100 p-4 font-semibold sm:text-base text-sm">
          <span >Product</span>
          <span>No of Healing</span>
          <span>Price</span>
        </div>

        <div className="flex items-center justify-between p-4 border-t ">
          {/* Product Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-1/3">
            <img src="/ds-img/ser1.webp" alt="Pregnancy Healing" className="sm:w-16 sm:h-16 w-12 h-12 rounded object-cover" />
            <div>
              <div className="font-medium text-xs sm:text-base">Pregnancy Healing</div>
              <span className="text-xs text-white px-3 py-1 rounded-lg hidden sm:block place-self-center bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)]">
                Selected Astrologer : Healer Gauri
              </span>
            </div>
              
          </div>

          {/* Quantity */}
          <div className=" flex items-center justify-center w-1/3">
            <div className="flex items-center gap-2 sm:gap-3 bg-white sm:p-2 p-1 rounded border shadow-sm w-fit">
              <input
                type="hidden"
                id="qty"
                name="product_qty[]"
                value={qty}
              />
              <input
                type="hidden"
                id="totalquantity"
                name="totalquantity"
                value={totalQuantity}
              />

              <button
                onClick={minusQty}
                className="sm:w-6 sm:h-6 w-4 h-4 rounded bg-purple-100 hover:bg-purple-200 sm:text-lg text-sm font-semibold sm:font-bold"> - </button>

              <span
                id="viewQtys"
                className="border sm:px-4 px-2 py-1 rounded text-center sm:text-sm text-xs text-gray-700 bg-gray-100"> {qty} </span>

              <button
                onClick={plusQty}
                className="sm:w-6 sm:h-6 w-4 h-4 rounded bg-purple-100 hover:bg-purple-200 sm:text-lg text-sm font-semibold sm:font-bold"> + </button>
            </div>
          </div>

          <div className="sm:text-lg text-base font-semibold w-1/3 place-items-center flex items-center justify-end">
            <span> 5100</span>
          </div>
          
        </div>
           <span className="text-xs text-white px-3 py-1 rounded-lg  sm:hidden place-self-center my-2 bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)]">
                Selected Astrologer : Healer Gauri
              </span>
      </div>

      {/* Payment Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Price Breakdown */}
        <div className=" rounded-xl sm:p-4 p-2 text-white shadow-2xl ">
          <h3 className=" bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] py-1 px-2 place-self-center w-full rounded-lg text-sm sm:text-lg font-bold mb-2">Per Session</h3>
          <div className="bg-white text-black rounded-xl sm:p-4 p-2 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Subtotal</span>
              <span className="text-sm"> 5100</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">GST @18%</span>
              <span className="text-sm"> 918</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold text-lg">
              <span className="text-sm font-medium">Total Payable Amount</span>
              <span className="text-sm"> 6018</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="col-span-2">
          <h3 className="sm:text-lg text-base font-bold mb-4 text-center">Payment Details</h3>
          <div className="grid grid-cols-3 sm:gap-4 gap-3">
            {[
              { name: 'Paytm', icon: '/prblm/pa-1.png' },
              { name: 'Freecharge', icon: '/prblm/pa-2.png' },
              { name: 'MobiKwik', icon: '/prblm/pa-4n.png' },
              { name: 'Credit/Debit Card', icon: '/prblm/pc-a.png' },
              { name: 'Net Banking', icon: '/prblm/pa-5.png' },
              { name: 'Rupay UPI', icon: '/prblm/pa-6.png' },
              { name: 'GooglePay', icon: '/prblm/pg-a.png' },
              { name: 'PhonePay', icon: '/prblm/ph-a.png' },
              { name: 'Bhim UPI', icon: '/prblm/bh-a.png' },
            ].map((method, idx) => (
              <button
                key={idx}
                className="bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] rounded-lg p-2  flex flex-col gap-1 items-center hover:scale-105 transition-transform shadow">
                <Image src={method.icon} alt={method.name} width={100} height={100} className="sm:h-8 sm:w-10.5  h-5.7 w-7" />
                <span className="text-xs sn:font-bold font-semibold text-white text-center">{method.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
