"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { BiSolidBadgeCheck, BiSolidPhoneCall } from "react-icons/bi";
import { FiMessageCircle } from "react-icons/fi";
import { FaPhoneAlt } from "react-icons/fa";
import StarRating from "@/components/Homepagecomp/Remedosha/StarRating";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";




export default function Astroprofile() {

  const router = useRouter();
const { main } = useParams();
  const astro_id = main?.[2]; // "3"

  console.log(astro_id)
const dispatch = useDispatch();
const { data = [], loading } = useSelector(
    (state) => state.astrologerReducer
  );
const astro = data?.find((item) => item.id ==  astro_id);
// useEffect(() => {
//     dispatch(fetchAstrologers());
//       }, []);

  if (!astro) return <div>Astrologer Not found</div>;
  const goToReq = () => {
    router.push("/homepage/chatAstro/ccrequest");
  };

  return (
    <div className="w-full p-3 pt-5 md:p-6 md:pt-10">
      <div className="max-w-6xl p-3 mx-auto rounded-lg shadow-md bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 md:p-6">

        <div className="flex items-center justify-end ">


          <div className="text-2xl font-bold text-gray-600 place-self-end">⋮</div>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row md:gap-10">
          <div className="flex flex-col items-center gap-2 ">
            <Image
           src={`/ds-img/${astro.profile_image}`}
              alt=  {astro.full_name}
              width={100}
              height={100}
              //   layout="fill"
              objectFit="cover"
              className="overflow-hidden border-4 border-yellow-400 rounded-full lg:w-50 lg:h-50 w-30 h-30"
            />
            <button className="px-4 py-2 mt-1 text-sm text-black bg-yellow-400 rounded-full shadow w-fit">
              Follow
            </button>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row md:items-start sm:gap-5 lg:gap-20">
            <div className="flex flex-col gap-2 py-2 text-sm md:text-base">
              <h2 className="flex items-center gap-1 text-xl text-gray-800 sm:text-xl sm:font-bold lg:text-3xl lg:font-semibold">
                {astro?.full_name} <BiSolidBadgeCheck className="w-5 h-5 text-green-500" />
              </h2>
              <div className="flex items-center gap-2 text-sm sm:text-sm lg:text-base"><span className="w-3 h-3 bg-green-600 rounded-full"></span><span className="text-base font-semibold text-green-600">Available</span></div>
              <div className="flex items-center gap-4 text-sm sm:text-sm lg:text-base"><span className="font-semibold text-black">{astro?.rating}/5</span>  <StarRating className="text-yellow-500" onRate={(val) => console.log('Rated:', val)} /> </div>
              <span className="text-sm font-semibold text-black sm:text-sm lg:text-base">775+ Satisfied Consultations</span>
              <div className="flex mt-0 text-sm text-gray-700 sm:gap-1 sm:text-sm lg:text-base lg:gap-4">
                <span className="font-bold ">₹ 24/min</span>
                <span className="font-bold "><FiMessageCircle className="inline w-4 h-4 mr-1" />116 mins</span>
                <span className="font-bold "><FaPhoneAlt className="inline w-4 h-4 mr-1" />1K mins</span>
              </div>
            </div>

            <div className="sm:w-[15rem] lg:w-[30rem] w-full flex flex-col text-black">
              <div className="space-y-2 text-sm sm:text-sm lg:text-base">
                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                  <span className="font-semibold ">Experience</span>
                  <span>{astro.experience}Years</span>
                </div>
                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                  <span className="font-semibold ">Language</span>
                  <span>{astro.languages}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                  <span className="font-semibold ">Skills</span>
                  <span>{astro.specialisation}</span>
                </div>
                <div className="grid grid-cols-2 gap-5 as-ex-grid">
                  <span className="font-semibold ">Expertise</span>
                  <span className="">
                    Career, Finance, Addiction, Anxiety, Child Birth, Family Conflicts, Family Problems
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-5 mt-6 text-sm sm:flex-col lg:flex-row md:text-base">
                <button  onClick={goToReq} className="flex items-center gap-3 px-4 py-1 text-white bg-green-600 rounded-lg shadow md:py-3">
                <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">  <FiMessageCircle className="text-xl" /><span className="font-semibold"> Start Chat</span></div>
                  <div className="flex items-center gap-3"> <span className="text-sm font-semibold line-through">₹
                    {astro.disc_chat_charge} /
                    min</span> <span className="font-semibold as-btn-free">Free</span></div></div>
                </button>
                <button  onClick={goToReq} className="flex items-center gap-3 px-4 py-1 text-white bg-green-600 rounded-lg shadow md:py-3">
                <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">  <BiSolidPhoneCall className="text-xl" /><span className="font-semibold"> Start Call</span></div>
                  <div className="flex items-center gap-3"> <span className="text-sm font-semibold line-through">₹
                    {astro.disc_chat_charge} / 
                    min</span> <span className="font-semibold as-btn-free">Free</span></div></div>
                </button>
              </div>
            </div>
           
          </div>
        </div>


        <div className="p-3 mt-4 border border-purple-100 rounded-lg shadow">
          <h3 className="mb-1 text-lg font-bold text-gray-800">About me</h3>
          <p className="text-sm text-gray-700">
            {astro?.about_me_en || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
}
