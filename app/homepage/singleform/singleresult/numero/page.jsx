"use client";

import Image from "next/image";

const numeroarr = [
  {
    name: "Demo",
    date: "6-121-2014",
    destiny_number: 8,
    radical_number: 6,
    name_number: 1,
    evil_num: "1,8",
    fav_color: "White",
    fav_day: "Thursday, Tuesday, Friday",
    fav_god: "Devi",
    fav_mantra: "|| Om Shum Shukray Namah ||",
    fav_metal: "Sillver",
    fav_stone: "Diamond, Opal",
    fav_substone: "Zircon, White Sapphire",
    friendly_num: "4,3,9",
    neutral_num: "2,5,7",
    radical_num: "6",
    radical_ruler: "Venus",
  },
];

const predarr = [
  {
    "prediction": "Do not let your past negative experience hamper your present. You might  face issues related to health. Changing your diet regime might help you feel better. Negative emotions which have been brewing since quite some time shall surface today. You shall be unusually sensitive to criticism. Avoid all activities involving physical risks. You might develop a throat problem.",
    "lucky_color": "White",
    "lucky_number": "7,9",
    "prediction_date": "17-6-2017"
  }
]

export default function Numero() {
  return (
    <section className="kundli-inter-page w-full flex flex-col items-center justify-center md:p-2 p-2">
      <div className="kundli-items-box-side w-full flex md:flex-row flex-col md:grid md:grid-cols-4  md:px-0 gap-5 py-1">
        <div className="basic-kundli-charts  flex flex-col gap-2 md:col-span-4 items-center">
          <h5 className="text-base text-center md:text-xl text-[#000] font-semibold">
            <span className="text-red-500">"Numerology & Favorability: </span>{" "}
            Everything You Should Know"
          </h5>
          <div className="mt-3 shadow-lg place-self-center relative rounded-lg overflow-hidden object-cover flex items-center justify-center w-full h-22 md:h-35"
            href={"/homepage/tarotmain/tarotpred"}><Image alt="Image 1" loading="lazy" unoptimized width={35} height={35} decoding="async" data-nimg="1" className="prblm-image bg-center bg-cover"
              src={"/prblm/pnum.jpeg"} />
          </div>
          <section className="basic-details-main w-full flex flex-col gap-5">

            <div>
              {predarr.map((pred, index) => (
                <div key={index} className="flex flex-col gap-5 text-[#000] border border-purple-200 rounded-lg shadow-lg px-3 md:px-5 py-3">
                  <div className="flex flex-col gap-2">
                    <span className="text-center text-base">Today's Prediction : </span>
                    <span className="text-sm">{pred.prediction}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 px-5 md:px-20 gap-5 md:gap-10">
                    <div className="flex items-center bg-purple-100 justify-between shadow-lg rounded-full px-5 py-2">
                      <span className="font-semibold">Lucky Number : </span> <span>{pred.lucky_number}</span>
                    </div>
                    <div className="flex items-center bg-purple-100 justify-between shadow-lg rounded-full  px-5 py-2 ">
                      <span className="font-semibold">Lucky Color : </span> <span>{pred.lucky_color}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              {numeroarr.map((numero, index) => (
                <div className="flex flex-col gap-10">
                  <div key={index} className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-5 text-[#000]">
                    <div className="flex flex-col items-center justify-center p-2 md:p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.destiny_number}</span>
                      <span className="bg-white rounded-full text-center  px-2 md:px-4 py-1 text-xs md:text-sm">Destiny Number</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.radical_number}</span>
                      <span className="bg-white rounded-full text-center  px-2 md:px-4 py-1 text-xs md:text-sm">Radical Number</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.name_number}</span>
                      <span className="bg-white rounded-full text-center px-2 md:px-4 py-1 text-xs md:text-sm">Name Number</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.evil_num}</span>
                      <span className="bg-white rounded-full text-center  px-2 md:px-4 py-1 text-xs md:text-sm">Evil Number</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.radical_ruler}</span>
                      <span className="bg-white rounded-full text-center g px-2 md:px-4 py-1 text-xs md:text-sm">Radical Ruler</span>
                    </div> <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.neutral_num}</span>
                      <span className="bg-white rounded-full text-center g px-2 md:px-4 py-1 text-xs md:text-sm">Neutral Number</span>
                    </div> <div className="flex flex-col items-center justify-center p-4 shadow-lg rounded-lg gap-2 bg-gradient-to-r from-[#c54e5a8a] to-[#7042ac8c]">
                      <span className=" md:text-xl font-semibold">{numero.friendly_num}</span>
                      <span className="bg-white rounded-full text-center g px-2 md:px-4 py-1 text-xs md:text-sm">Friendly Number</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}




