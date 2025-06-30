"useState";
"use client";
import Image from "next/image";

const percentage = [
  {
    "ashtakoota_percentage": 58,
    "manglik_match_percentage": 85,
    "rajju_match_percentage": 100,
    "vedha_match_percentage": 100,
    "match_percentage": 79,
    "is_match_good": true
  }
]
const pointarr = [
  {
    id: 1,
    name: "Ashtakoota",
    src: "/ds-img/wedding-couple.png",
    nmdet: {
      "status": "true",
      "received_points": 22
    }
  },
  {
    id: 2,
    name: "Manglik",
    src: "/ds-img/ology.webp",
    nmdet: {
      "status": "true",
      "male_percentage": 18.75,
      "female_percentage": 18.75
    }
  },
  {
    id: 3,
    name: "Rajju_dosha",
    src: "/ds-img/galaxy.png",
    nmdet: {
      "status": "false"
    },
  },
  {
    id: 4,
    name: "Vedha_dosha",
    src: "/ds-img/k11.png",
    nmdet: {
      "status": "false"
    },
  },
]

export default function Kundlical() {


  return (
    <div className="flex flex-col md:gap-5 gap-2">
      <h5 className="py-3 text-center text-xl font-semibold text-black">Kundli Percentage Details :   </h5>
      <div className="flex items-center justify-center gap-5 md:gap-20 text-[#000]">
        <Image src="/ds-img/newmatchboy.png" alt="weds image" width={50} height={50} className="md:w-20 w-13 h-auto" />
        <Image src="/ds-img/Couple.png" alt="weds image" width={50} height={50} />
        <Image src="/ds-img/newmatchgrl.png" alt="weds image" width={50} height={50} className="md:w-20 w-13 h-auto" />
      </div>

      <div className="grid grid-cols-2 gap-5 md:gap-10 text-[#000]  w-full">
        <div className="basicboy bg-red-200 rounded-lg text-xs shadow-lg flex flex-col gap-2 md:px-8 px-2 py-4">
          <div className="flex items-center gap-1"><span className="font-semibold">Name : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Date & Time : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Place : </span> <span></span></div>

        </div>
        <div className="basicgrl bg-pink-200 text-xs rounded-lg shadow-lg flex flex-col gap-2 md:px-8 px-2 py-4">
          <div className="flex items-center gap-1"><span className="font-semibold">Name : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Date & Time : </span> <span></span></div>
          <div className="flex items-center gap-1"><span className="font-semibold">Birth Place : </span> <span></span></div>

        </div>
      </div>

 

      <div className="w-full">
        {percentage.map((percent, index) => (
          <div key={index} className="w-full grid-cols-3 grid md:grid-cols-5 md:gap-4 gap-2 md:p-5 p-3 shadow-xl rounded-lg bg-gradient-to-r from-[#c54e5a44] to-[#7042ac57]">
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-2xl text-xl text-[#2f1254] font-extrabold">{percent.ashtakoota_percentage}%</span>
              <span className="text-xs md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Ashtakoota Percentage</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-2xl text-xl text-[#2f1254] font-extrabold">{percent.manglik_match_percentage}%</span>
              <span className="text-xs md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Manglik Match Percentage</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-2xl text-xl text-[#2f1254] font-extrabold">{percent.rajju_match_percentage}%</span>
              <span className="text-xs md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Rajju Match Percentage</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-2xl text-xl text-[#2f1254] font-extrabold">{percent.vedha_match_percentage}%</span>
              <span className="text-xs md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Vedha Match Percentage</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="md:text-2xl text-xl text-[#2f1254] font-extrabold">{percent.match_percentage}%</span>
              <span className="text-xs md:font-semibold text-[#000] bg-purple-100 px-2 py-1 rounded-lg">Match Percentage</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 w-full text-[#000] gap-5">
        {pointarr.map((point, index) => (

          <div className="px-2 py-2 rounded-lg shadow-lg point-bx flex gap-2 flex-col  items-center justify-center bg-gradient-to-r from-[#c54e5a6b] to-[#7042ac98]" key={index}>
            <Image src={point.src} width={40} height={40} alt="points image" />
            <h5 className="p-1 w-full rounded-full bg-white text-center text-sm font-semibold ">{point.name}</h5>
            <div className="p-1 w-full rounded-full bg-white text-center text-xs  "><span>Status : </span>  <span>{point.nmdet.status}</span></div>

          </div>
        ))}
      </div>

    </div>
  );
}
