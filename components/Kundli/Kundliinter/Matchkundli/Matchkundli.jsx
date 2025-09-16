// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import useScrollZoom from "@/app/Hooks/scrollZoom";
// import UserDetFD from "@/components/Smcompo/UserDetFD";
// import Personal from "@/components/Smcompo/Personal";

// export default function Matchkundli() {
//     useScrollZoom(".head-wrap");
//     const router = useRouter();

//     const [formData1, setFormData1] = useState({
//         name: "",
//         dob: "",
//         birthTime: "",
//         birthPlace: "",
//     });
//     const [formData2, setFormData2] = useState({
//         name: "",
//         dob: "",
//         birthTime: "",
//         birthPlace: "",
//     });
//       const handleBoyChange = (e) => {
//     setBoyData({ ...boyData, [e.target.name]: e.target.value });
//   };

//   const handleGirlChange = (e) => {
//     setGirlData({ ...girlData, [e.target.name]: e.target.value });
//   };



//     const handleSubmit = () => {

//         router.push("/inKundli/getKundlipage/matchHoro/matchKundli");
//     };

//     return (
//         <div className="basic-kundli-charts flex flex-col gap-4 items-center">
//             <h5 className="text-xl text-black font-semibold text-center">
//                 <span className="text-red-500">Free Match Making - Kundli Milan</span> - Find your right one, through matchmaking
//             </h5>

//             <div className="w-full flex flex-col md:flex-row gap-4">
//                 <UserDetFD
//                     title="Boy's Details"
//                     formData={boyData}
//                     handleChange={handleBoyChange}
//                 />
//                 <UserDetFD
//                     title="Girl's Details"
//                     formData={girlData}
//                     handleChange={handleGirlChange}
//                 />
//             </div>

//             <button
//                 onClick={handleSubmit}
//                 className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-md"
//             >
//                 Match Kundli
//             </button>

//             <div className="result-compat border border-gray-400 rounded-lg p-5 text-black flex flex-col gap-6 mt-8">
//                 <div className="flex flex-col gap-2 head-wrap">
//                     <h5 className="text-base text-center">
//                         <span className="text-red-400 font-semibold">Kundli Milan & Gun Milan</span> to Check Possibilities of Marriage
//                     </h5>
//                     <div className="text-sm space-y-2">
//                         <p>Kundli matching is a crucial aspect before marriage in Vedic tradition. It checks compatibility based on horoscopes (Gun Milan).</p>
//                         <p>With Astrotalk's free software, know how compatible you and your partner are using 8 key factors (Kootas) that sum up to 36 points.</p>
//                     </div>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                     <h5 className="text-base text-center">
//                         What happens during <span className="text-red-400 font-semibold">Kundli Milan & Gun Milan</span>
//                     </h5>
//                     <div className="text-sm space-y-2">
//                         <p>AshtaKoot Milan considers 8 parameters: Varna, Vashya, Tara, Yoni, Grah Maitri, Gana, Rashi, and Nadi. More matching points = higher compatibility.</p>
//                         <div className="bg-purple-100 rounded-lg shadow-lg flex flex-col gap-1 px-5 py-5">
//                             <span className="bg-purple-400 rounded-lg px-10 py-1 flex justify-between font-semibold"><span>Koota</span><span>Max Points</span></span>
//                             {[
//                                 ["Varna", 1],
//                                 ["Vashya", 2],
//                                 ["Tara", 3],
//                                 ["Yoni", 4],
//                                 ["Grah Maitri", 5],
//                                 ["Gana", 6],
//                                 ["Rashi", 7],
//                                 ["Nadi", 8],
//                             ].map(([name, pts]) => (
//                                 <span key={name} className="bg-purple-300 rounded-lg px-10 py-1 flex justify-between"><span>{name}</span><span>{pts}</span></span>
//                             ))}
//                             <span className="bg-purple-400 rounded-lg px-10 py-1 flex justify-between font-semibold"><span>Total</span><span>36</span></span>
//                         </div>
//                     </div>
//                 </div>

//                 <Personal />
//             </div>
//         </div>
//     );
// }
