"use client";

import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import CartPage from "../Healing/CartPage";
import { useState } from "react";

const packs = [
  { name: "MiniTop", price: 50, talktime: 50 },
  { name: "EasyTop", price: 100, talktime: 100 },
  { name: "QuickTop", price: 200, talktime: 200 },
  { name: "SmartTop", price: 500, talktime: 500 },
  { name: "PrimeTop", price: 1000, talktime: 1000 },
  { name: "Topmost", price: 2000, talktime: 2000 },
  { name: "WiseTop", price: 3000, talktime: 3000 },
  { name: "BestTop", price: 5000, talktime: 5000 },
  { name: "Ultimate", price: 20000, talktime: 20000 },
];

const RePack = ({ setShowProDetail }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");

  const [cart, setCart] = useState(false);

  const handleSelect = () => {
    if (typeof setShowProDetail === "function") {
      setShowProDetail(false);
    }
    setCart(true);
  };

  return (
    <div className="p-6 w-7xl">
      {

        !cart ? 

        <div>
        <div className="flex flex-col justify-between gap-4 mb-8 md:flex-row md:items-center">
          <div className="relative flex items-center justify-center w-full p-6 overflow-hidden bg-white rounded-lg shadow-lg">
            <div className="absolute top-0 left-0 z-0 w-full h-full overflow-hidden">
              <div className="wave "></div>
              <div className="wave"></div>
              <div className="wave "></div>
            </div>

            <div className="relative z-10 flex items-center justify-between w-full space-y-4">
              <div className="text-lg font-semibold text-gray-800 ">
                <span className="text-xl font-semibold">
                  Add Money to Wallet
                </span>
              </div>
              <div className="flex flex-col items-center px-4 py-2 font-medium text-black transition bg-yellow-400 rounded-full shadow-xl hover:bg-yellow-500">
                <span>
                  Available balance <b>:</b>
                </span>
                <span> ₹ 1000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
          {packs.map((pack, idx) => (
            <div
              key={idx}
              className="relative flex flex-col justify-between p-5 overflow-hidden bg-white border border-gray-200 shadow-lg rounded-xl"
            >
              <span className="rotate-[-42deg] w-28 text-center absolute top-[17px] left-[-27px] bg-gradient-to-r from-yellow-400 to-orange-400 text-[0.6rem]  text-white px-2 py-1 rounded-tr-lg rounded-bl-lg shadow">
                Special Offer
              </span>
              <div className="text-center">
                <h3 className="mb-1 text-lg font-semibold text-purple-700">
                  {pack.name}
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  ₹ {pack.price}
                </p>
              </div>
              <button
                onClick={handleSelect}
                className="w-full px-4 py-2 mt-4 text-sm font-medium text-white transition-colors rounded-lg cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
              >
                Select Pack
              </button>
            </div>
          ))}
        </div>
      </div>

        : 
<CartPage className="place-self-center" />


      }
    
    </div>
  );
};

export default RePack;
