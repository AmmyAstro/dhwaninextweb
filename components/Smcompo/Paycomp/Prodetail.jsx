'use client';
import { useState } from "react";

export default function Prodetail({ initialQty = 1, totalQuantity = 10 }) {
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
    <div className="upr-div border border-gray-200 rounded-xl overflow-hidden flex flex-col">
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
  );
}