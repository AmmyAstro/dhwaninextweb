import React from "react";
import CustomInput from "../Custom/CustomInput";
import CustomSelect from "../Custom/CustomSelect";

const UserDetailsForm = ({
  title = "Your Details",
  formData,
  handleChange,
  handleSubmit,
  days = [],
  months = [],
  years = [],
  hours = [],
  minutesAndSeconds = [],
  namePlaceholder = "Enter your name...",
  birthPlacePlaceholder = "Enter Birth place...",

}) => (

  <div className="w-1/2 md:p-6 p-2 py-3 bg-pink-200 shadow-lg rounded-lg">
    <h2 className="md:text-xl text-center text-[#000] font-semibold md:mb-4 mb-2">
      {title}
    </h2>
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col md:flex-row items-start justify-between">
        <div className="w-full">
  
          <CustomInput
            label={"Name"}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder={namePlaceholder}
            className="mt-1 p-1.5 md:p-2 shadow-lg rounded-full placeholder:text-xs text-sm text-[#666] bg-white outline-0 border-0 w-[100%]" />
        </div>
      </div>

      <div className="dob-dt flex gap-2 w-full justify-between">
        <div>
          <label className="block text-xs md:text-sm text-[#666] font-medium">
            Date of Birth:
          </label>
          <div className="flex space-x-2">
            {/* <CustomSelect
              name="dobDay"
              value={formData.dobDay}
              onChange={handleChange}
              required
              options={["Day", ...days]} 
              className="shadow-lg w-full text-black border-none outline-none"
            />

            <CustomSelect
              name="dobMonth"
              value={formData.dobMonth}
              onChange={handleChange}
              required
              options={["Month", ...months]} 
              className="shadow-lg w-full text-black border-none outline-none"
            />

            <CustomSelect
              name="dobYear"
              value={formData.dobYear}
              onChange={handleChange}
              required
              options={["Year", ...years]} 
              className="shadow-lg w-full text-black border-none outline-none"
            /> */}
            <CustomInput 
            type={"date"}
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="shadow-lg w-full text-black border-none outline-none p-2 rounded-full"
            placeholder="Select Date of Birth"
            required
          />
          </div>
        </div>

        <div>
          <label className="block text-xs md:text-sm text-[#666] font-medium">
            Birth Time:
          </label>
          <div className="flex space-x-2">
            {/* <CustomSelect
              name="birthHour"
              value={formData.birthHour}
              onChange={handleChange}
              required
              options={["HH", ...hours]} 
              className="shadow-lg w-full text-black border-none outline-none"
            />

            <CustomSelect
              name="birthMinute"
              value={formData.birthMinute}
              onChange={handleChange}
              required
              options={["MM", ...minutesAndSeconds]} 
              className="shadow-lg w-full text-black border-none outline-none"
            />

            <CustomSelect
              name="birthSecond"
              value={formData.birthSecond}
              onChange={handleChange}
              required
              options={["SS", ...minutesAndSeconds]} 
              className="shadow-lg w-full text-black border-none outline-none"
            /> */}

            <CustomInput
              type={"time"}
              name="birthTime"
              value={formData.birthTime}
              onChange={handleChange}
              className="shadow-lg w-full text-black border-none outline-none p-2 rounded-full"
              placeholder="Select Birth Time"
              required
            />
          </div>
        </div>
      </div>

      <div className="w-full">
   
        <CustomInput
          label={"Birth Place"}
          type="text"
          name="birthPlace"
          value={formData.birthPlace}
          onChange={handleChange}
          required
          placeholder={birthPlacePlaceholder}
          className="md:w-full w-full mt-1 md:p-2 p-1.5 text-[#666] placeholder:text-xs rounded-full bg-white outline-0 border-0 shadow-lg"
        />
      </div>
    </form>
  </div>
);

export default UserDetailsForm;