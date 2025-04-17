import Image from "next/image";
import { BiSolidBadgeCheck } from "react-icons/bi";
import { FiMessageCircle } from "react-icons/fi";
import { FaPhoneAlt, FaRegUserCircle  } from "react-icons/fa";
import { FaStarHalfAlt, FaLanguage, FaWallet } from "react-icons/fa";

export default function Astroprofile() {
    const rating = 4.27;
    const total = 357;
    const ratingsBreakdown = {
      5: 250,
      4: 30,
      3: 20,
      2: 2,
      1: 55,
    };
  
    const maxRating = Math.max(...Object.values(ratingsBreakdown));
  
    const getBarWidth = (count) => `${(count / maxRating) * 100}%`;
    const getBarColor = (star) => {
      switch (star) {
        case 5:
          return 'bg-green-600';
        case 4:
          return 'bg-green-400';
        case 3:
          return 'bg-yellow-400';
        case 2:
          return 'bg-red-300';
        case 1:
          return 'bg-red-500';
        default:
          return 'bg-gray-400';
      }
    };
  return (
    <div className=" bg-yellow-50 p-6 pt-10 w-full">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-purple-100 via-indigo-100 to-purple-50 p-6 rounded-lg shadow-md">
      
        <div className="flex items-center justify-end ">

          {/* <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 9.75L12 4.5l9 5.25M4.5 10.5v7.125c0 .621.504 1.125 1.125 1.125h3.75V15a1.5 1.5 0 011.5-1.5h3a1.5 1.5 0 011.5 1.5v3.75h3.75c.621 0 1.125-.504 1.125-1.125V10.5"
              />
            </svg>
            <span className="text-sm font-medium bg-yellow-300 px-2 py-1 rounded">
              Uday's Profile
            </span>
          </div> */}

          <div className="text-2xl text-gray-600 font-bold place-self-end">⋮</div>
        </div>

    
        <div className="flex flex-col md:flex-row  gap-10">
          <div className=" flex flex-col gap-2">
            <Image
              src="/ds-img/anvi.svg"
              alt="Uday"
              width={100}
              height={100}
            //   layout="fill"
              objectFit="cover"
              className="w-35 h-35 rounded-full overflow-hidden border-4 border-yellow-400"
            />
              <button className="mt-1 bg-yellow-400 text-black px-3 py-2 rounded-full shadow">
              Follow
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-1">
              Tarot Anvi <BiSolidBadgeCheck className="text-green-500 w-5 h-5" />
            </h2>
            <p className="text-gray-600">Vedic, Palmistry</p>
            <p className="text-gray-600">Bengali, Hindi</p>
            <p className="text-gray-600">Exp: 5 Years</p>

            <div className="flex gap-4 text-sm mt-2 text-gray-700">
              <span className="font-semibold">₹ 24/min</span>
              <span className="font-semibold"><FiMessageCircle  className="inline w-4 h-4 mr-1" />116 mins</span>
              <span className="font-semibold"><FaPhoneAlt  className="inline w-4 h-4 mr-1" />1K mins</span>
            </div>

            <div className="mt-6 flex gap-4">
              <button className="bg-green-600 text-white px-4 py-2 rounded-full shadow">
                Start Chat
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-full shadow">
                Start Call
              </button>
            </div>

          
          </div>
          <div className="bg-purple-500 text-white p-6 rounded-md w-full max-w-sm">
      <div className="bg-purple-500 p-4 rounded-md text-center">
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
          <FaRegUserCircle  className="w-4 h-4" /> {total} + Total
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {Object.entries(ratingsBreakdown)
          .sort((a, b) => b[0] - a[0])
          .map(([star, count]) => (
            <div key={star} className="flex items-center gap-2 text-sm">
              <div className="w-6 text-right">{star}★</div>
              <div className="flex-1 bg-purple-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 ${getBarColor(Number(star))} rounded-full`}
                  style={{ width: getBarWidth(count) }}
                ></div>
              </div>
            </div>
          ))}
      </div>
    </div>
        </div>

 
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">About me</h3>
          <p className="text-gray-700">
            Uday, a dedicated Vedic Astrologer based in India, is passionate about assisting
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
