'use client';

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import axios from "axios";

import CustomButton from "../Custom/CustomButton";
import CustomInput from "../Custom/CustomInput";
import CustomSelect from "../Custom/CustomSelect";
// import { setFormInput } from "@/app/redux/services/daUserFormSlice";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";

export default function Formremedies({ slug }) {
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
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = Array.from({ length: currentYear - 1960 + 1 }, (_, i) => currentYear - i);
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Convert birthplace to lat/lon
  const fetchCoordinates = async (place) => {
    try {
      const resp = await axios.get("https://geocode.maps.co/search", { params: { q: place } });
      if (resp.data && resp.data[0]) {
        return {
          lat: parseFloat(resp.data[0].lat),
          lon: parseFloat(resp.data[0].lon),
        };
      }
    } catch (err) {
      console.error("Geocoding error:", err);
    }
    return { lat: 0, lon: 0 };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let { lat, lon } = await fetchCoordinates(formData.birthplace);
    const tzone = lon / 15;

    const finalForm = {
      name: formData.name,
      day: Number(formData.day),
      month: Number(formData.month),
      year: Number(formData.year),
      hour: Number(formData.hour),
      min: Number(formData.min),
      lat,
      lon,
      tzone,
    }


    console.log("✅ Final Payload Sent to Redux:", finalForm);
    dispatch(setdaUserForm(finalForm));

    router.push(`/formpage/formresult/${slug}`);
  };

  return (
    <section className="kundli-main-page py-5">
      <div className="w-full md:max-w-7xl flex flex-col gap-5 items-center justify-center">
        <form onSubmit={handleSubmit} className="bg-[#dfc7fd6e] shadow-lg rounded-lg p-6 space-y-4 w-[90%] md:w-[70%]">
          <CustomInput
            label="Name"
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          {/* DOB */}
          <div className="flex space-x-2">
            <CustomSelect name="day" value={formData.day} onChange={handleChange} options={days} required />
            <CustomSelect name="month" value={formData.month} onChange={handleChange} options={months} required />
            <CustomSelect name="year" value={formData.year} onChange={handleChange} options={years} required />
          </div>

          {/* Time */}
          <div className="flex space-x-2">
            <CustomSelect name="hour" value={formData.hour} onChange={handleChange} options={hours} required />
            <CustomSelect name="min" value={formData.min} onChange={handleChange} options={minutes} required />
          </div>

          {/* Birthplace */}
          <CustomInput
            label="Birth Place"
            type="text"
            name="birthplace"
            placeholder="Enter your place of birth..."
            value={formData.birthplace}
            onChange={handleChange}
            required
          />

          <div className="flex justify-center">
            <CustomButton variant="purple" type="submit" className="w-[40%]">SUBMIT</CustomButton>
          </div>
        </form>
      </div>
    </section>
  );
}
