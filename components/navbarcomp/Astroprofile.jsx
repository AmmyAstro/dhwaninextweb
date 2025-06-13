import Image from "next/image";
import { BiSolidBadgeCheck, BiSolidPhoneCall } from "react-icons/bi";
import { FiMessageCircle } from "react-icons/fi";
import { FaPhoneAlt, } from "react-icons/fa";
import StarRating from "../Homepagecomp/StarRating";



export default function Astroprofile() {
  const goToReq = () => {
    router.push("/homepage/chatAstro/astroprofile/ccrequest");
  };
  return (
    <div className=" p-3 md:p-6 md:pt-10 pt-5 w-full ">
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 p-3 md:p-6 rounded-lg shadow-md">

        <div className="flex items-center justify-end ">


          <div className="text-2xl text-gray-600 font-bold place-self-end">⋮</div>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 md:gap-10">
          <div className=" flex flex-col gap-2 items-center">
            <Image
              src="/ds-img/anvi.svg"
              alt="Uday"
              width={100}
              height={100}
              //   layout="fill"
              objectFit="cover"
              className="lg:w-50 lg:h-50 w-30 h-30 rounded-full overflow-hidden border-4 border-yellow-400"
            />
            <button className="mt-1 w-fit bg-yellow-400 text-black px-4 py-2 rounded-full text-sm shadow">
              Follow
            </button>
          </div>
          <div className="flex flex-col  sm:flex-row md:items-start sm:gap-5 lg:gap-20 gap-5">
            <div className=" flex flex-col  gap-2 py-2 text-sm md:text-base">
              <h2 className=" sm:text-xl sm:font-bold lg:text-3xl text-xl lg:font-semibold text-gray-800 flex items-center gap-1">
                Tarot Anvi <BiSolidBadgeCheck className="text-green-500 w-5 h-5" />
              </h2>
              <div className="flex items-center text-sm sm:text-sm lg:text-base gap-2"><span className="h-3 w-3 rounded-full bg-green-600"></span><span className="text-green-600 font-semibold text-base">Available</span></div>
              <div className="flex items-center text-sm sm:text-sm lg:text-base gap-4"><span className="font-semibold text-black">4.50/5</span>  <StarRating className="text-yellow-500" onRate={(val) => console.log('Rated:', val)} /> </div>
              <span className="font-semibold text-sm sm:text-sm lg:text-base text-black">775+ Satisfied Consultations</span>
              <div className="flex sm:gap-1 text-sm sm:text-sm lg:text-base lg:gap-4 mt-0 text-gray-700">
                <span className="font-bold ">₹ 24/min</span>
                <span className="font-bold "><FiMessageCircle className="inline w-4 h-4 mr-1" />116 mins</span>
                <span className="font-bold "><FaPhoneAlt className="inline w-4 h-4 mr-1" />1K mins</span>
              </div>
            </div>

            <div className="sm:w-[15rem] lg:w-[30rem] w-full flex flex-col text-black">
              <div className="space-y-2 text-sm sm:text-sm lg:text-base">
                <div className=" gap-5 grid grid-cols-2 as-ex-grid ">
                  <span className=" font-semibold ">Experience</span>
                  <span>3 Years</span>
                </div>
                <div className=" gap-5 grid grid-cols-2 as-ex-grid">
                  <span className=" font-semibold">Language</span>
                  <span>English, Hindi, Punjabi</span>
                </div>
                <div className=" gap-5 grid grid-cols-2 as-ex-grid">
                  <span className=" font-semibold">Skills</span>
                  <span>VEDIC, TAROT, PALMISTRY</span>
                </div>
                <div className=" gap-5 grid grid-cols-2 as-ex-grid">
                  <span className=" font-semibold">Expertise</span>
                  <span className="">
                    Career, Finance, Addiction, Anxiety, Child Birth, Family Conflicts, Family Problems
                  </span>
                </div>
              </div>

              <div className="mt-6 flex sm:flex-col lg:flex-row items-center justify-center gap-5 text-sm md:text-base">
                <button  onClick={goToReq} className="bg-green-600  text-white px-4 md:py-3 py-1 rounded-lg shadow flex items-center gap-3">
                <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">  <FiMessageCircle className="text-xl" /><span className="font-semibold"> Start Chat</span></div>
                  <div className="flex items-center gap-3"> <span class="text-sm font-semibold line-through">₹
                    20 /
                    min</span> <span class="as-btn-free font-semibold">Free</span></div></div>
                </button>
                <button  onClick={goToReq} className="bg-green-600  text-white px-4 md:py-3 py-1 rounded-lg shadow flex items-center gap-3">
                <div className="flex flex-col gap-1">  <div className="flex items-center gap-3">  <BiSolidPhoneCall className="text-xl" /><span className="font-semibold"> Start Call</span></div>
                  <div className="flex items-center gap-3"> <span class="text-sm font-semibold line-through">₹
                    20 /
                    min</span> <span class="as-btn-free font-semibold">Free</span></div></div>
                </button>
              </div>
            </div>
            {/* <div className=" text-black py-1 px-4 rounded-md  w-[18rem]">
              <div className="bg-[#00000024] p-2 rounded-md text-center">
                <div className="text-4xl font-semibold">{rating.toFixed(2)}</div>
                <div className="flex items-center justify-center my-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStarHalfAlt
                      key={i}
                      className={`w-5 h-5 ${rating >= i + 1 ? 'text-yellow-400' : rating > i ? 'text-yellow-400 fill-current' : 'text-gray-400'}`}
                      fill={rating > i && rating < i + 1 ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-center gap-1 text-sm">
                  <FaRegUserCircle className="w-4 h-4" /> {total} + Total
                </div>
              </div>

              <div className="mt-2 space-y-0">
                {Object.entries(ratingsBreakdown)
                  .sort((a, b) => b[0] - a[0])
                  .map(([star, count]) => (
                    <div key={star} className="flex items-center gap-2 text-sm">
                      <div className="w-6 text-right">{star}★</div>
                      <div className="flex-1 bg-[#00000024] rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-3 ${getBarColor(Number(star))} rounded-full`}
                          style={{ width: getBarWidth(count) }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div> */}
          </div>
        </div>


        <div className="mt-4 border border-purple-100 rounded-lg p-3 shadow">
          <h3 className="text-lg font-bold text-gray-800 mb-1">About me</h3>
          <p className="text-gray-700 text-sm">
            Anvi, a dedicated Vedic Astrologer based in India, is passionate about assisting
            clients in times of need. His readings, guided by spiritual insights, adhere to
            Astrology ethics, aiming to bring stability to people's lives. He strives to offer
            clarity and profound insights, empowering clients with spiritual knowledge about the
            energies surrounding us. Services include Marriage Consultation, Career and Business,
            Love and Relationship, Wealth and Property, and more.
          </p>
        </div>
      </div>
    </div>
  );
}
