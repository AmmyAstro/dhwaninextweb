'use client';

import React from "react";
import CustomInput from "../Custom/CustomInput";
import { LocationSelector } from "@/app/common";
import { FaClock } from "react-icons/fa6";
import { useLanguage } from "@/app/context/LangContext";
const UserDetFD = ({
  title = "Your Details",
  namePlaceholder = "Enter your name...",
  // birthPlacePlaceholder = "Enter Birth Place...",
  formData,
  handleChange,
  handleLocationSelect,
}) => {
  const {messages:t}= useLanguage();
  return (
    <div className="w-full p-3 pb-4 bg-purple-200 shadow-lg rounded-lg">
      <h2 className="text-base md:text-lg text-center text-black font-semibold mb-2">
        {title}
      </h2>

      <div className="flex flex-col gap-3">
    
        <div>
          <CustomInput
            label={t?.kform?.name || "Name"}
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            required
            placeholder={namePlaceholder}
            className="w-full p-2 shadow-md rounded-full text-sm text-[#333] bg-white outline-none border-none"
          />
        </div>


        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/2">
            <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
      {t?.kform?.dob || "Date of Birth"}
            </label>
            <CustomInput
              type="date"
              name="dob"
              value={formData.dob || ""}
              onChange={handleChange}
              className="w-full p-2 shadow-md rounded-full text-sm bg-white outline-none border-none"
              required
            />
          </div>

          <div className="w-full md:w-1/2 relative">
            <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
             {t?.kform?.time || "Time of Birth"}
            </label>
            <div className="relative">
              <CustomInput
                type="time"
                name="birthTime"
                value={formData.birthTime || ""}
                onChange={handleChange}
                className="w-full p-2 pl-10 shadow-md rounded-full text-sm bg-white outline-none border-none"
                required
              />
         
              <span className="absolute left-45 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                <FaClock />
              </span>
            </div>
          </div>

        </div>

      
        <div>
          <LocationSelector
            placeholder= {t?.kform?.placeh || "Your birth place/location"}

            onSelect={handleLocationSelect} 
          />
        </div>
      </div>
    </div>
  );
};

export default UserDetFD;
