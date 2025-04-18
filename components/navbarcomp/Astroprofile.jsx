import Image from "next/image";
import { BiSolidBadgeCheck } from "react-icons/bi";
import { FiMessageCircle } from "react-icons/fi";
import { FaPhoneAlt, FaRegUserCircle } from "react-icons/fa";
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


          <div className="text-2xl text-gray-600 font-bold place-self-end">⋮</div>
        </div>


        <div className="flex flex-col md:flex-row  gap-10">
          <div className=" flex flex-col gap-2 items-center">
            <Image
              src="/ds-img/anvi.svg"
              alt="Uday"
              width={100}
              height={100}
              //   layout="fill"
              objectFit="cover"
              className="w-35 h-35 rounded-full overflow-hidden border-4 border-yellow-400"
            />
            <button className="mt-1 w-fit bg-yellow-400 text-black px-4 py-2 rounded-full text-sm shadow">
              Follow
            </button>
          </div>
          <div className="flex items-start gap-30">
            <div className="">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-1">
                Tarot Anvi <BiSolidBadgeCheck className="text-green-500 w-5 h-5" />
              </h2>
              <p className="text-gray-600">Vedic, Palmistry</p>
              <p className="text-gray-600">Bengali, Hindi</p>
              <p className="text-gray-600">Exp: 5 Years</p>

              <div className="flex gap-4 text-sm mt-2 text-gray-700">
                <span className="font-semibold">₹ 24/min</span>
                <span className="font-semibold"><FiMessageCircle className="inline w-4 h-4 mr-1" />116 mins</span>
                <span className="font-semibold"><FaPhoneAlt className="inline w-4 h-4 mr-1" />1K mins</span>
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
            <div className=" text-black py-1 px-4 rounded-md  w-[18rem]">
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
            </div>
          </div>
        </div>


        <div className="mt-6">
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
