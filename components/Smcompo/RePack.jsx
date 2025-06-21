"use client";

import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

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

  const handleSelect = (pack) => {
    if (typeof setShowProDetail === "function") {
      setShowProDetail(false);
    }

    // Passing selected pack info in query parameters
    router.push(
      `/homepage/${mode}Astro/repack/paynow?showProDetail=false&pack=${pack.name}&price=${pack.price}&talktime=${pack.talktime}`
    );
  };

  return (
    <div className="p-6  w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="relative w-full bg-white shadow-lg rounded-lg overflow-hidden flex items-center justify-center p-6">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="wave "></div>
            <div className="wave"></div>
            <div className="wave "></div>
          </div>

          <div className="relative flex items-center justify-between z-10 w-full space-y-4">
            <div className=" text-lg font-semibold text-gray-800">
              <span className="font-semibold text-xl">Add Money to Your Wallet – Select Pack</span>
            </div> 
            <div className="bg-yellow-400 hover:bg-yellow-500 text-black shadow-xl items-center flex flex-col  font-medium py-2 px-4 rounded-full transition">
              <span>Available Balance <b>:</b></span>
              <span>1000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
        {packs.map((pack, idx) => (
          <div
            key={idx}ll
            className="relative bg-white shadow-lg rounded-xl border border-gray-200 p-5 flex flex-col justify-between overflow-hidden" >
            <span className="rotate-[-42deg] w-28 text-center absolute top-[17px] left-[-27px] bg-gradient-to-r from-yellow-400 to-orange-400 text-[0.6rem]  text-white px-2 py-1 rounded-tr-lg rounded-bl-lg shadow">
              Special Offer
            </span>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-purple-700 mb-1">
                {pack.name}
              </h3>
              <p className="text-2xl font-bold text-gray-900">₹ {pack.price}</p>
            </div>
            <button
              onClick={() => handleSelect(pack)}
              className="cursor-pointer mt-4 w-full px-4 text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-2 rounded-lg font-medium transition-colors" >
              Select Pack
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RePack;
