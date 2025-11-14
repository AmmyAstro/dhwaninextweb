'use client';
import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { IoCall, IoVideocam } from "react-icons/io5";
import Sumout from './Sumout';
import Astrolo from '../Consultations/Concompo/Astrolog';
import Forminp from '../Consultations/Concompo/Forminp';
import CustomButton from '@/components/Custom/CustomButton';

export default function Muhurata() {
  const [showPopup, setShowPopup] = useState(true);
  const [showConsultPage, setShowConsultPage] = useState(true);
  const [showAstroPage, setShowAstroPage] = useState(false);
  const [showSumoutPage, setShowSumoutPage] = useState(false);
  const [selectedMuhurta, setSelectedMuhurta] = useState('');

  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContinue = () => {
    setShowPopup(false);
  };

  const handleNextClick = () => {
    if (!selectedMuhurta || selectedMuhurta === 'Choose an option') {
      toast.error('Please select a required Muhurat option!');
      return;
    }
    setShowConsultPage(false);
    setShowAstroPage(true);
    setShowSumoutPage(false);
    scrollToTop();

  };

  const handleNextToSummary = () => {
    setShowConsultPage(false);
    setShowAstroPage(false);
    setShowSumoutPage(true);
    scrollToTop();

  };

  const handleGoBack = () => {
    setShowConsultPage(true);
    setShowAstroPage(false);
    setShowSumoutPage(false);
    scrollToTop();

  };


  return (
    <div className="relative w-full">
      {showPopup && (
        <div className="fixed inset-0 z-50 bg-[#00000062] bg-opacity-15 flex items-center justify-center">
          <div className="bg-white border-2 border-purple-300 rounded-lg shadow-lg p-3 md:p-6 w-[90%] md:w-[50%] text-center">
            <div className="flex flex-col md:flex-row items-center gap-5">
              <Image
                src="/prblm/muhuimage.png"
                alt="Shubh Muhurat Consultation"
                width={100}
                height={100}
                unoptimized
                className="w-[8rem] rounded-lg h-[8rem]"
              />
              <div className="flex flex-col gap-2 text-black text-sm items-start">
                <span className='flex flex-col md:flex-row justify-between w-full'>
                  <h5 className="text-sm md:text-base font-semibold">Muhurata Consultation</h5>
                  <span className="text-sm md:text-base font-semibold">Duration : 20min</span>
                </span>
                <span className='flex items-center gap-3 text-sm md:text-base font-semibold'>
                  <h4>Fee :</h4><h5>[RS 200 / min]</h5>
                </span>
                <p className='text-start'>This is the service which can be taken in cases where any important work needs to be started.</p>
              </div>
            </div>
            <button 
              aria-label="Continue to Muhurata Consultation"
              onClick={handleContinue}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold px-3 text-sm md:px-6 py-2 rounded-lg shadow"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      <div className={`bg-yellow-50 min-h-screen flex items-start justify-center p-4 md:p-6 w-full ${showPopup ? 'blur-sm pointer-events-none' : ''}`}>
        <div className="bg-white shadow-lg rounded-lg flex flex-col w-full max-w-6xl overflow-hidden">

          {showConsultPage && (
            <div className="consult-page relative flex flex-col md:flex-row w-full md:h-screen md:overflow-hidden">
              <div className="md:w-1/2 w-full p-4 md:p-6 flex items-start justify-center sticky top-0 left-0 md:h-screen bg-white z-10">
                <Image
                  src="/prblm/muhuimage.png"
                  alt="Shubh Muhurat Consultation"
                  width={100}
                  height={100}
                  unoptimized
                  className="w-[25rem] rounded-lg md:h-[25rem] h-[16rem]"
                />
              </div>

              <div className="md:w-1/2 w-full md:h-screen overflow-y-scroll p-4 md:p-6 right-det">
                <h1 className="md:text-2xl text-xl font-bold text-gray-800 mb-2 text-start">Shubh Muhurat Consultation</h1>
                <p className="md:text-xl text-base font-semibold text-gray-700 mb-2">₹2,511.00 – ₹4,111.00</p>
                <div className="text-gray-700 md:mb-6 mb-3 text-xs md:text-sm bg-yellow-50 px-3 py-2 rounded-lg shadow-lg">
                  <strong>Auspicious Vedic Timing for Your Most Important Moments.</strong>
                  <p>Receive a personalized Shubh Muhurat based on your birth chart and Vedic Panchang.</p>
                </div>

                <div className="mb-4 flex flex-col md:flex-row items-center justify-between">
                  <label className="block text-sm md:text-base text-gray-700 font-semibold mb-2">Select Your Required Muhurat</label>
                  <select className="w-full text-xs md:text-sm text-black border border-gray-300 rounded-lg p-1" value={selectedMuhurta}
                    onChange={(e) => setSelectedMuhurta(e.target.value)}>
                    <option>Choose an option</option>
                    <option>Marriage</option>
                    <option>Medication/Surgery</option>
                    <option>New Home Entry</option>
                    <option>Child Conception/Delivery</option>
                    <option>Starting New Job</option>
                    <option>Others</option>

                  </select>
                </div>

                <div className="bg-yellow-50 py-4 px-4 rounded-lg text-gray-800 md:space-y-4 space-y-2">
                  <h2 className="md:text-base text-sm font-semibold flex items-center gap-2">
                    <span role="img" aria-label="muhurat-icon">🪔</span>
                    What You Will Receive:
                  </h2>
                  <ul className="list-disc text-xs md:text-sm list-inside space-y-2 ">
                    <li>A <span className="font-semibold">personalized Muhurat</span>, chosen after carefully studying your <span className="font-semibold">Janma Kundali</span></li>
                    <li>A short and clear <span className="font-semibold">PDF report</span> with the selected date, time, and astrological reasoning</li>
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <CustomButton aria-label="Book your Audio consultation"
                    onClick={handleNextClick}
                    className=" flex items-center gap-2  next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                  ><IoCall className="text-2xl" />

                    <span className='text-xs md:text-sm'>Book your Audio <br /> consultation</span>
                  </CustomButton>
                  <CustomButton aria-label="Book your Video consultation"
                    onClick={handleNextClick}
                    className="flex items-center gap-2 next-cont mt-4  place-self-center bg-green-500 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                  ><IoVideocam className="text-2xl" />

                    <span className='text-xs md:text-sm'>Book your Video <br /> consultation </span>
                  </CustomButton></div>
              </div>
            </div>
          )}

          {showAstroPage && (
            <div className="astro-page w-full flex  items-center justify-center place-self-center text-black">
              <div className="flex flex-col gap-5 w-[80%] items-center justify-center place-self-center py-5">

                <Astrolo />

                <Forminp />


                <div className="flex justify-between items-center pt-4 border-t text-sm md:text-sm place-self-end gap-10">
                  <CustomButton aria-label="Go Back" variant={"red"} onClick={handleGoBack} className="text-blue-800 font-semibold flex items-center gap-1 hover:underline">
                    ← Go Back
                  </CustomButton>
                  <CustomButton aria-label="Next to Summary" variant={"green"} onClick={handleNextToSummary} className="px-2 py-2 text-xl">
                    Next: <span className="font-bold">Summary</span> →
                  </CustomButton>

                </div>
              </div>

            </div>
          )}
          {showSumoutPage && (
            <Sumout />
          )}

        </div>
      </div>
    </div>
  );
}
