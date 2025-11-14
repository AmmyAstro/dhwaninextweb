
"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import axios from "axios";

import CustomButton from "../Custom/CustomButton";
import CustomInput from "../Custom/CustomInput";
import CustomSelect from "../Custom/CustomSelect";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";

export default function Formscalc({ slug }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    day: "",
    month: "",
    year: "",
    hour: "",
    min: "",
    birthplace: "",
  });

  const currentYear = new Date().getFullYear();

  const range = (n, start = 0) => Array.from({ length: n }, (_, i) => i + start);

  const options = {
    days: range(31, 1),
    months: range(12, 1),
    years: range(currentYear - 1960 + 1).map((_, i) => currentYear - i),
    hours: range(24),
    minutes: range(60),
  };

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const fetchCoordinates = async (place) => {
    try {
      const { data } = await axios.get("https://geocode.maps.co/search", {
        params: { q: place },
      });
      if (data?.[0]) {
        return { lat: +data[0].lat, lon: +data[0].lon };
      }
    } catch (err) {
      // console.error("Geocoding error:", err);
    }
    return { lat: 0, lon: 0 };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { lat, lon } = await fetchCoordinates(formData.birthplace);

    const finalForm = {
      ...formData,
      day: +formData.day,
      month: +formData.month,
      year: +formData.year,
      hour: +formData.hour,
      min: +formData.min,
      lat,
      lon,
      tzone: lon / 15,
    };

    dispatch(setdaUserForm(finalForm));
 router.push(`/singleform/singleresult/${slug}`);  };

  return (
    <section className="kundli-main-page py-5 w-full flex items-center justify-center">
      <div className="w-full md:max-w-7xl flex flex-col gap-5 items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-[#dfc7fd6e] shadow-lg rounded-lg p-6 flex flex-col gap-3 w-[40%]"
        >
          <CustomInput
            label="Name"
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border-gray-300 shadow"
          />


          <div className="flex space-x-2">
            {["day", "month", "year"].map((field, idx) => (
              <CustomSelect
                key={idx}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                options={options[field + "s"]}
                required
                className="rounded-full text-black bg-white w-[80%] border-gray-300 shadow"
              />
            ))}
          </div>


          <div className="flex space-x-2">
            {["hour", "min"].map((field, idx) => (
              <CustomSelect
                key={idx}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                options={options[field === "min" ? "minutes" : field + "s"]}
                required
                className="rounded-full text-black bg-white w-[80%] border-gray-300 shadow"
              />
            ))}
          </div>



          <CustomInput
            label="Birth Place"
            type="text"
            name="birthplace"
            placeholder="Enter your place of birth..."
            value={formData.birthplace}
            onChange={handleChange}
            required
            className="border-gray-300 shadow"

          />

          <div className="flex justify-center">
            <CustomButton aria-label="Submit Kundli Details" variant="purple" type="submit" className="w-[40%]">
              SUBMIT
            </CustomButton>
          </div>
        </form>
      </div>
    </section>
  );
}

