'use client'
 import Image from "next/image"
export default function Horocommon({ heading, subheading, icon, paragraphs })  {
return(
        <section className="max-w-5xl mx-auto px-4 py-8 text-center">
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{heading}</h1>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-600 mt-2">{subheading}</h2>

      {/* Icon */}
      <div className="flex justify-center mt-4 mb-6">
        <div className="bg-yellow-400 rounded-full p-2 border-4 border-white shadow-md">
          <Image src={icon} alt="horoscope icon" width={48} height={48} />
        </div>
      </div>

      <hr className="my-6 border-t border-gray-300 w-full" />

      {/* Paragraphs */}
      <div className="text-gray-700 space-y-6 text-sm sm:text-base text-left">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="leading-relaxed">{para}</p>
        ))}
      </div>
    </section>
)
}