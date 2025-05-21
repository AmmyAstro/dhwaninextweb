"use client";

import Image from "next/image";
import Link from "next/link";

import { IoFilterOutline, IoSearch } from "react-icons/io5";

export default function Healing() {
  const healing = [
    { name: "Pranic Healing", img: "/ds-img/healnw.jpg", pri: "999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Child Birth Healing", img: "/ds-img/healnw2.png", pri: "1000", description: "Pregnancy Healing helps you recover from a tough or long birth by improving your physical and emotional well-being." },
    { name: "Legal Matters Healing", img: "/ds-img/healnw3.jpg", pri: "888", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Prosperity Healing", img: "/ds-img/healnw4.png", pri: "1999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Career Healing", img: "/ds-img/healnw5.png", pri: "2999", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Medical Healing", img: "/ds-img/healnw6.png", pri: "1001", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Angel Healing", img: "/ds-img/healnw7.jpg", pri: "800", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Relationship Healing", img: "/ds-img/healnw8.jpg", pri: "900", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Chakra Healing", img: "/ds-img/healnw9.jpg", pri: "1300", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
    { name: "Reiki Healing", img: "/ds-img/healnw10.jpg", pri: "1400", description: "Pranic Healing is a natural, no-touch energy healing technique that aims to balance and harmonize the body's energy." },
  ];

  return (
    <section className=" relative p-2 sm:p-5 flex w-full flex-col items-center self-center ">
      <div className="ui-group w-full">
        <div className=" bl-rec text-center flex flex-row items-center gap-5">
          <span className="uproline"></span>

          <form action="#" method="get">
            <span className="dash-span-inp flex items-center">
              <input
                type="search"
                name="search"
                className="dash-inp outline-0 border-0 placeholder:text-[#777] placeholder:text-xs"
                placeholder="Search services here...."
              />
              <IoSearch className="text-[#000]" />
            </span>
          </form>
          <span className="uproline"></span>
        </div>
      </div>

      <div className="healing-card-main grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 py-5 xl:p-5 w-[100%] xl:w-[90%]">
        {healing.map((heal, index) => (
          // <div
          //   key={index}
          //   className="element-item cat-Service"
          //   data-category="cat-Service" >
          //   <Link href="#" className="text-center">
          //     <div className="heal-main-card">
          //       <div className="heal-main-img-card">
          //         <Image
          //           src={heal.img}
          //           alt="healing services"
          //           className="dsser-img-hm"
          //           loading="lazy"
          //           width={100}
          //           height={100}
          //         />
          //       </div>
          //       <div className="flex flex-col w-full gap-1 px-3">
          //         <h5 className="text-base font-semibold text-[#000] rounded-lg p-1">{heal.name}</h5>
          //         <div className="flex items-center justify-between w-full">
          //           <div className="price-heal flex flex-col items-center justify-center flex-wrap md:flex-nowrap ">
          //             <div className="flex items-center gap-2">
          //               <h5 className="text-xs md:text-xs text-[#000] ">Starting From</h5>
          //               <span className="text-[#b80c0c] text-sm font-semibold">₹ {heal.pri} </span>
          //             </div>
          //             <span className="text-xs text-[#888]">(Per Session)</span>
          //           </div>
          //           <div className="heal-book-btn">
          //             <button className="rounded-full cursor-pointer px-4 py-2 text-sm bg-[#f5c300] text-[#000]">Book </button>
          //           </div>
          //         </div>
          //       </div>
          //     </div>
          //   </Link>
          // </div>


          //   <div
          //   key={index}
          //   className="element-item cat-Service bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
          //   data-category="cat-Service"
          // >
          //   <Link href="#" className="block">
          //     <div className="relative">
          //       <Image
          //         src={heal.img}
          //         alt="healing services"
          //         className="w-full h-45 object-cover rounded-t-2xl"
          //         width={300}
          //         height={160}
          //       />
          //     </div>
          //     <div className="px-4 py-2">
          //       <h5 className="text-lg text-center font-semibold text-gray-900 mb-1">{heal.name}</h5>
          //       <div className="flex items-center justify-between mt-1">
          //       <p className="text-sm text-gray-600">Starting From</p>

          //         <span className="text-[#b80c0c] font-bold text-base">₹ {heal.pri}</span>
          //         <span className="text-xs text-gray-500">(Per Session)</span>
          //       </div>
          //       <button className="w-full mt-2 bg-yellow-400 text-black py-2 rounded-full text-sm font-medium hover:bg-yellow-300">
          //         Book
          //       </button>
          //     </div>
          //   </Link>
          // </div>

          // <div
          //   key={index}
          //   className="element-item cat-Service w-72 rounded-[2rem] overflow-hidden bg-gradient-to-b from-[#8a2be2] to-white shadow-2xl p-0 relative text-center"
          //   data-category="cat-Service"
          // >
          //   <Link href="#" className="block">

          //     <div className="absolute top-3 left-3 bg-white text-xs text-[#8a2be2] px-3 py-1 rounded-md font-semibold shadow-md z-10">
          //       New
          //     </div>

          //     <div className="relative z-10 h-45  overflow-hidden flex items-center justify-center bg-white rounded-b-[50%] shadow-lg">
          //       <Image
          //         src={heal.img}
          //         alt="healing product"
          //         className="w-full h-45  object-cover drop-shadow-xl "
          //         width={100}
          //         height={100}
          //       />
          //     </div>

          //     <div className="mt-2">

          //     </div>

          //     <div className="mt-2 px-4 text-center">
          //       <h3 className="text-lg font-semibold text-gray-800">{heal.name}</h3>
          //       <p className="text-xs text-[#000]">{heal.description.slice(0, 75)}{heal.description.length > 78 ? '...' : ''} </p>
          //     </div>

          //     <div className="mt-3 mb-3 flex items-center justify-around">
          //       <div className="flex flex-col items-center gap-1">
          //         <span className="inline-block text-[#8a2be2] bg-white px-4 py-1 rounded-full font-bold text-base shadow-md">
          //           ₹ {heal.pri} <span className="text-[10px]">Per Session</span>
          //         </span>
          //         {/* <span className="text-xs text-[#000]">Per Session</span> */}


          //       </div>
          //       <button className="bg-[#8a2be2] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#7325c0] transition">
          //         Buy Now
          //       </button>
          //     </div>
          //   </Link>
          // </div>


          <div
            key={index}
            className="element-item cat-Service  rounded-[2rem] overflow-hidden bg-[#892be226] shadow-xl text-center"
            data-category="cat-Service"
          >
            <Link href="#" className="block">

              <div className="relative w-full sm:h-50 h-35 overflow-hidden">
                <Image
                  src={heal.img}
                  alt="healing product"
                  className="w-full h-full object-cover"
                  width={300}
                  height={160}
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                  }}
                />
              </div>

              <div className="sm:p-4 p-1">
                <h3 className="text-[#8a2be2] font-bold text-base  sm:text-lg mb-1">{heal.name}</h3>

                {/* <div className="inline-block bg-white px-4 py-1 rounded-full text-[#333] text-sm font-semibold shadow-md mb-2">
                  ₹{heal.pri} Per Session
                </div> */}

                <p className="text-xs text-gray-500 hidden sm:block">
                  {heal.description.slice(0, 75)}{heal.description.length > 75 ? '...' : ''}
                </p>

                <div className="mt-3 mb-1 flex flex-col sm:flex-row w-full items-center justify-around gap-3">
                  <div className="flex flex-col w-full items-center gap-1">
                    <span className="inline-block text-[#8a2be2] bg-white px-3 py-1 rounded-full font-bold text-sm sm:text-base shadow-md">
                      ₹ {heal.pri} <span className="text-[10px]">Per Session</span>
                    </span>


                  </div>
                  <button className="bg-[#8a2be2] w-[80%] text-white px-4 py-2 rounded-full text-sm sm:text-base font-medium hover:bg-[#7325c0] transition">
                    Book Now
                  </button>
                </div>
              </div>
            </Link>
          </div>






        ))}
      </div>
    </section>
  );
}
