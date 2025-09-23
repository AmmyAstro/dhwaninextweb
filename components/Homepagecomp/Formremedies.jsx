"use client";

import {  useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import axios from "axios";

import CustomButton from "../Custom/CustomButton";
import CustomInput from "../Custom/CustomInput";
import CustomSelect from "../Custom/CustomSelect";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";
import Kundlioth from "../Smcompo/Kundlioth";
import Bestsell from "../Smcompo/Bestsell";
import Sidebanner from "../Smcompo/Sidebanner";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../Smcompo/Callchatsec";
import Image from "next/image";
import { AlertLoading } from "@/app/common";
import { FaSalesforce } from "react-icons/fa";



export default function Formremedies({ slug }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const [alert,setAlert] = useState(false);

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
      console.error("Geocoding error:", err);
    }
    return { lat: 0, lon: 0 };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(true);
    const { lat, lon } = await fetchCoordinates(formData.birthplace);

    const finalForm = {  ...formData,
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
    setAlert(false);
    router.push(`/formpage/formresult/${slug}`);
  };

  return (
    <section className="kundli-main-page py-5">
      <div className="kundli-img-txt col-span-2 flex md:max-w-7xl  items-center justify-center bg-gradient-to-r from-pink-100 to-yellow-100 shadow-xl rounded-2xl p-5">
        {/* <Image
          alt="ganesh ji image"
          className="kundli-imgs hidden md:block w-30 h-30 rounded-full object-contain"
          loading="lazy"
          width={100}
          height={100}
          unoptimized
          src="/ds-img/ganeshji.png"
        /> */}
        <div className="kundli-para flex text-black flex-col text-sm">
          <h4 className="py-1 md:pb-1 text-xl md:text-2xl text-center uppercase font-bold">
            Discover Your Future with a Free Online Personalized Kundli
          </h4>
          <p>
            Kundli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time... undli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time
          </p>
        </div>
      </div>

      <div className="kundli-page mt-5 md:max-w-7xl grid grid-cols-7  gap-5 items-start justify-center p-2">
        <div className="flex flex-col col-span-5 gap-5 w-full">

          <div className="head-wrap  grid grid-cols-6 gap-5 text-black kundloi-top   ">

            <div className="kundli-img-txt col-span-2 flex flex-col items-center  bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5">
              <Image
                alt="ganesh ji image"
                className="kundli-imgs hidden md:block w-58 h-52 "
                loading="lazy"
                width={100}
                height={100}
                unoptimized
                src="/ds-img/ganeshji.png"
              />
              <div className="kundli-para flex flex-col text-sm mt-2">
                <h4 className="py-1 md:pb-2 text-xl md:text-2xl text-center font-semibold">
                  KUNDLI FREE ONLINE
                </h4>
                <p>
                  Kundli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time...
                </p>
              </div>
            </div>


            <div className="flex col-span-4 flex-col gap-5 bg-[#dfc7fd6e] shadow-lg rounded-2xl p-6">
              <h2 className="text-xl mt-3 font-semibold mb-5 text-center text-purple-700">
                Get Personalized Kundli - Enter Your Details
              </h2>
              <form
                onSubmit={handleSubmit}
                className=" flex flex-col gap-3 w-full"
              >
                <CustomInput
                  label="Name"
                  type="text"
                  name="name"
                  placeholder="Enter Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border-gray-300 text-sm"
                />


                <div className="flex flex-col space-x-2 text-black">
                  <label className="text-sm font-medium mb-1" htmlFor="Birth Time">Date of Birth</label>
                  <div className="flex">
                    {["day", "month", "year"].map((field, idx) => (
                      <CustomSelect

                        key={idx}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        options={options[field + "s"]}
                        required
                        className="rounded-full text-black bg-white w-[80%]  px-4 py-2 border-gray-300 text-sm shadow"
                      />
                    ))}
                  </div>
                </div>


                <div className="flex flex-col space-x-2 text-black">
                  <label className="text-sm font-medium mb-1" htmlFor="Birth Time">Time of Birth</label>
                  <div className="flex">
                    {["hour", "min"].map((field, idx) => (
                      <CustomSelect
                        key={idx}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        options={options[field === "min" ? "minutes" : field + "s"]}
                        required
                        className="rounded-full text-black bg-white w-[80%] px-4 py-2 border-gray-300 text-sm shadow"
                      />
                    ))}
                  </div>
                </div>



                <CustomInput
                  label="Birth Place"
                  type="text"
                  name="birthplace"
                  placeholder="Enter your place of birth..."
                  value={formData.birthplace}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border-gray-300 text-sm"

                />

                <div className="flex justify-center">
                  <CustomButton type="submit" className="bg-purple-600 hover:bg-purple-700 w-40 text-white px-4 py-2 justify-center place-self-center self-center flex  rounded-full shadow-lg">
                    SUBMIT
                  </CustomButton>
                </div>
              </form>
            </div>
          </div>

          <Kundlioth />

        </div>

        <div className="kundli-sec-side-item col-span-2 w-full">
          <div className="kundli-side rounded-2xl shadow-xl p-3   gap-5">

            <div className="side-sec ">
              <div className="k-side-top  border-0  flex flex-col gap-5">
                <Bestsell />
                {/* <Kunservice /> */}
                <Sidebanner />
              </div>
            </div>
          </div>


        </div>

      </div>
      <Freereport />
      <Recastro />
      <FAQue />
      <Callchatsec />

      <AlertLoading show={alert} title="Please Wait.." />
    </section>
  );
}















