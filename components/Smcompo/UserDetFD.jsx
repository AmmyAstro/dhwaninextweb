'use client';

import React from "react";
import CustomInput from "../Custom/CustomInput";
import { LocationSelector } from "@/app/common";

const UserDetFD = ({
  title = "Your Details",
  namePlaceholder = "Enter your name...",
  birthPlacePlaceholder = "Enter Birth Place...",
  formData,
  handleChange,
  handleLocationSelect, // parent will handle updating formData
}) => {
  return (
    <div className="w-full p-3 pb-4 bg-purple-200 shadow-lg rounded-lg">
      <h2 className="text-base md:text-lg text-center text-black font-semibold mb-2">
        {title}
      </h2>

      <div className="flex flex-col gap-3">
        {/* Name */}
        <div>
          <CustomInput
            label="Name"
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            required
            placeholder={namePlaceholder}
            className="w-full p-2 shadow-md rounded-full text-sm text-[#333] bg-white outline-none border-none"
          />
        </div>

        {/* DOB + Birth Time */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/2">
            <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
              Date of Birth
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

          <div className="w-full md:w-1/2">
            <label className="block text-xs md:text-sm text-[#666] font-medium mb-1">
              Birth Time
            </label>
            <CustomInput
              type="time"
              name="birthTime"
              value={formData.birthTime || ""}
              onChange={handleChange}
              className="w-full p-2 shadow-md rounded-full text-sm bg-white outline-none border-none"
              required
            />
          </div>
        </div>

        {/* Location Selector */}
        <div>
          <LocationSelector
            placeholder={birthPlacePlaceholder}
            onSelect={handleLocationSelect} // pass straight to parent
          />
        </div>
      </div>
    </div>
  );
};

export default UserDetFD;
