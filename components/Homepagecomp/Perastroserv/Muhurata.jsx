'use client';
import { useState } from 'react';
import Image from 'next/image';

export default function Muhurata() {
  const [showPopup, setShowPopup] = useState(true);
  const [showAstroPage, setShowAstroPage] = useState(false);

  const handleContinue = () => {
    setShowPopup(false);
  };

  const handleNextClick = () => {
    setShowAstroPage(true);
  };

  return (
    <div className="relative w-full">
      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 bg-[#00000062] bg-opacity-15 flex items-center justify-center">
          <div className="bg-white border-2 border-purple-300 rounded-lg shadow-lg p-6 w-[50%] text-center">
            <div className="flex items-start gap-5">
              <Image
                src="/prblm/muhuimage.png"
                alt="Shubh Muhurat Consultation"
                width={100}
                height={100}
                unoptimized
                className="w-[8rem] rounded-lg h-[8rem]"
              />
              <div className="flex flex-col gap-2 text-black text-sm items-start">
                <span className='flex justify-between w-full'>
                  <h5 className="text-base font-semibold">Muhurata Consultation</h5>
                  <span className="text-base font-semibold">Duration : 20min</span>
                </span>
                <span className='flex items-center gap-3 text-base font-semibold'>
                  <h4>Fee :</h4><h5>[RS 200 / min]</h5>
                </span>
                <p>This is the service which can be taken in cases where any important work needs to be started.</p>
              </div>
            </div>
            <button
              onClick={handleContinue}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
            >
              Continue
            </button>
          </div>
        </div>
      )}


      <div className={`bg-yellow-50 min-h-screen flex items-start justify-center p-6 w-full ${showPopup ? 'blur-sm pointer-events-none' : ''}`}>
        <div className="bg-white shadow-lg rounded-lg flex flex-col w-full max-w-6xl overflow-hidden">


          {!showAstroPage && (
            <div className="consult-page flex items-start w-full">
              <div className="w-1/2 p-8  flex items-start justify-center">
                <Image
                  src="/prblm/muhuimage.png"
                  alt="Shubh Muhurat Consultation"
                  width={100}
                  height={100}
                  unoptimized
                  className="w-[25rem] rounded-lg h-[25rem]"
                />
              </div>

              <div className="p-8 lg:w-1/2 w-full flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Shubh Muhurat Consultation</h1>
                <p className="text-xl font-semibold text-gray-700 mb-2">₹2,511.00 – ₹4,111.00</p>
                <div className="text-gray-700 mb-6 text-sm bg-purple-200 px-3 py-2 rounded-lg shadow-lg">
                  <strong>Auspicious Vedic Timing for Your Most Important Moments.</strong>
                  <p>Receive a personalized Shubh Muhurat based on your birth chart and Vedic Panchang.</p>
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <label className="block text-gray-700 font-semibold mb-2">Select Your Required Muhurat</label>
                  <select className="w-full text-sm text-black border border-gray-300 rounded-lg p-1">
                    <option>Choose an option</option>
                    <option>Marriage</option>
                    <option>Medication/Surgery</option>
                    <option>New Home Entry</option>
                    <option>Child Conception/Delivery</option>
                    <option>Starting New Job</option>
                  </select>
                </div>

                <div className="bg-yellow-50 py-4 px-4 rounded-lg text-gray-800 space-y-4">
                  <h2 className="text-base font-semibold flex items-center gap-2">
                    <span role="img" aria-label="muhurat-icon">🪔</span>
                    What You Will Receive:
                  </h2>
                  <ul className="list-disc list-inside space-y-2 text-sm ">
                    <li>
                      A <span className="font-semibold">personalized Muhurat</span>, chosen after carefully studying your <span className="font-semibold">Janma Kundali</span>
                    </li>
                    <li>
                      A short and clear <span className="font-semibold">PDF report</span> with the selected date, time, and astrological reasoning
                    </li>

                  </ul>
                </div>


                <button
                  onClick={handleNextClick}
                  className="next-cont mt-4 w-[35%] place-self-center bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Astro Page */}
          {showAstroPage && (
            <div className="astro-page w-full  flex items-center justify-center place-self-center text-black">

              <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center">
                <div className="flex flex-col w-full ">
                  <h5 className='text-xl font-semibold py-2'>Basic Details :</h5>
                  <form className="space-y-4 grid grid-cols-2 ">
                    <div className="flex flex-col items-start justify-between">
                      <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Your Name <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Write your good name" className="w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm" required />
                    </div>

                    <div className="flex flex-col items-start justify-between">
                      <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Date of Birth <span className="text-red-500">*</span></label>
                      <input type="date" className="text-sm text-black w-[70%] border border-gray-300 rounded-lg p-1" required />
                    </div>

                    <div className="flex flex-col items-start justify-between">
                      <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Time of Birth <span className="text-red-500">*</span></label>
                      <input type="time" className="w-[70%] border border-gray-300 rounded-lg p-1" required />
                    </div>

                    <div className="flex flex-col items-start ">
                      <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Place of Birth <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Write City/Town, State, Country of Birth" className="w-[70%] border border-gray-300 rounded-lg p-1 placeholder:text-gray-400 placeholder:text-sm" required />
                    </div>         

                      <div className="flex flex-col  items-start ">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Email Address <span className="text-red-500">*</span></label>
                        <input type="email" placeholder="Enter your email address" className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1" />
                      </div>
                      <div className="flex flex-col">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Phone Number <span className="text-red-500">*</span></label>
                        <div className="flex">
                          <select className="border border-gray-300  rounded-l-md p-1 text-sm bg-white">
                            <option value="+91">🇮🇳</option>
                          </select>
                          <input type="text" placeholder="081234 56789" className=" placeholder:text-sm w-[70%] border border-gray-300  border-l-0 rounded-r-md p-1" />
                        </div>
                      </div>

                      <div className="space-y-2 text-sm md:text-sm">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Gender <span className="text-red-500">*</span></label>
                        <div className="flex flex-col gap-2">
                          {["Male", "Female", "Others"].map(gender => (
                            <label key={gender} className="flex items-center gap-2">
                              <input type="checkbox" className="border  border-gray-300 form-checkbox  rounded" />
                              {gender}
                            </label>
                          ))}
                        </div>
                      </div>



                      <div className="flex flex-col">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Place Of Birth <span className="text-red-500">*</span></label>
                        <input type="text" placeholder="Please fill your place of Birth" className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1" />
                      </div>
                      <div className="flex flex-col">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Native Current City <span className="text-red-500">*</span></label>
                        <input type="text" placeholder="please fill current city" className="placeholder:text-sm w-[70%] border border-gray-300  rounded-md p-1" />
                      </div>

                      <div className="flex flex-col text-sm md:text-sm">
                        <label className="block text-gray-700 font-semibold text-sm md:text-sm mb-1">Your Detailed Concern <span className="text-red-500">*</span></label>
                        <textarea rows="4" className=" placeholder:text-sm border border-gray-300  rounded-md p-1" placeholder="Enter your text here....."></textarea>
                      </div>                  

                  </form>

                </div>
                <div className="flex flex-col">
                  <h5 className="text-xl text-black py-3 text-center font-semibold">Select Best Astrologers for Muhurata Consultation</h5>
                  <div className="grid grid-cols-4 gap-3">
                    {[1, 2, 3, 4].map((_, i) => (
                      <div key={i} className="border border-purple-200 flex items-center gap-3 py-2 px-4 rounded-lg">
                        <Image src="/ds-img/anvi.svg" width={80} height={80} unoptimized alt='astrologer image' className='rounded-full' />
                        <div className="astro-name-exp flex flex-col items-center gap-1">
                          <h2 className="sm:mt-1 text-sm sm:text-base font-bold text-black">Tarot Anvi</h2>
                          <span className="flex flex-wrap justify-center items-center gap-1">
                            <p className="text-[10px] md:text-xs text-yellow-300 bg- rounded-lg py-1 px-2 w-fit">Exp: 10+ Yrs</p>
                            <span className="text-[10px] md:text-xs text-yellow-300 flex gap-1 bg-[#00000880] p-1 rounded-lg">1000 <h6>Orders</h6></span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                        <button className="text-blue-800 font-semibold flex items-center gap-1 hover:underline">
                          ← Go Back
                        </button>
                        <button className="bg-green-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-red-900 flex items-center gap-1">
                          Next: <span className="font-bold">Summary</span> →
                        </button>
                      </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
