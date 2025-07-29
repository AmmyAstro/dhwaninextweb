'use client'
import React from "react";

export default function ChooseMethod({ onSelect,choose }) {

return (
    <div className=" inset-0 z-50  bg-opacity-50 rounded-lg flex justify-center items-center w-full h-[55vh] mt-10 ">
      <div className="bg-[#ffffff] rounded-2xl shadow-lg w-14/15 max-w-3xl p-6 h-[70%] relative">
         <h2 className="mb-1 text-xl font-bold text-center text-purple-700">
         Phone Call Connected ...
        </h2>

        <h6 className="mb-1 font-bold text-center text-purple-400 text-blue-50">
             Calling Status: Astrologer Waiting
            </h6>

      

        <div className="grid justify-around grid-cols-1.3 gap-10 px-5">
         

          <button
            onClick={() => onSelect("mobile")}
            className="flex flex-col items-center p-5 transition shadow-md cursor-pointer hover:scale-102 bg-gradient-to-r from-purple-500 via-purple-300 to-purple-500 hover:bg-purple-200 rounded-xl"
          >
            <img
              src="/prblm/phone-contact.gif"
              alt="Mobile Call"
              className="w-16 h-16 mb-2 rounded-lg"
            />
            <span className="text-xl font-semibold text-purple-800">Mobile Call</span>
          </button> 
        </div>
      </div>
    </div>
  );
}