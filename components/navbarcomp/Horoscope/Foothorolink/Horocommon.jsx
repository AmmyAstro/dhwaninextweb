'use client'
import Callchatsec from "@/components/Smcompo/Callchatsec"
import Image from "next/image"
export default function Horocommon({ heading, subheading, paragraphs, horoscopes }) {
  return (
    <section className="w-full text-center">
      <div className="horo-icons-zod relative w-full mx-auto py-5 mt-[6px] h-[9rem] sm:py-5 px-4 rounded-b-xl  overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-3/3 h-full bg-cover  bg-center"
            style={{ backgroundImage: "url('/ds-img/mnew.jpg')" }}
          ></div>
        </div>

        <div className="relative service-horocope flex flex-col justify-center">
          <div className=" flex flex-col  justify-center  bg-[#000000c0] px-15 py-5 w-[50%] place-self-center rounded-xl">
            <span className="text-2xl text-white font-bold place-self-center">{heading}</span>
            <h1 className="text-[#efd335] text-base sm:text-xl  text-center font-semibold">
              •{subheading} •
            </h1>
          </div>
        </div>
      </div>

      <div className="text-gray-700 max-w-6xl my-5 place-self-center  text-sm sm:text-base text-left">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="leading-relaxed">{para}</p>
        ))}
      </div>


      <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-6xl my-5 place-self-center gap-6">
        {horoscopes.map((item, index) => (
          <div key={index} className="bg-white rounded-full border border-gray-200 shadow-purple-300 shadow-lg p-4 flex items-center gap-4 hover:scale-102 ">
            <div className="min-w-[100px]">
              <Image
                src={item.img}
                alt={item.sign}
                width={100}
                height={100}
                className="rounded-md "
              />
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg text-black font-semibold">{item.sign} {item.date} Horoscope</h3>
              <p className="text-sm text-gray-700 mt-1 line-clamp-5">
                {item.text}
              </p>
              <span className="mt-2 text-sm font-semibold text-black hover:underline cursor-pointer">
                read more
              </span>
            </div>
          </div>
        ))}
      </div>

<Callchatsec/>

    </section>
  )
}