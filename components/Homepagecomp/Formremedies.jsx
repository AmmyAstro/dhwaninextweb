"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import Image from "next/image";

import CustomButton from "../Custom/CustomButton";
import CustomInput from "../Custom/CustomInput";
import CustomSelect from "../Custom/CustomSelect";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";

import Kundlioth from "../Smcompo/Kundlioth";
import Bestsell from "../Smcompo/Bestsell/Bestsell";
import Sidebanner from "../Smcompo/Sidebanner";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../Smcompo/Callchatsec";
import { AlertLoading, LocationSelector } from "@/app/common";
import { useLanguage } from "@/app/context/LangContext";
import { createKundliHash } from "@/utils/kundliHash";
import { saveKundli } from "@/lib/kundliStore";

export default function Formremedies({ slug }) {
  const { messages: t } = useLanguage();
  const dispatch = useDispatch();
  const router = useRouter();

  const [alert, setAlert] = useState(false);

  // ✅ Removed default day/month/year values
  const [formData, setFormData] = useState({
    name: "",
    day: "",
    month: "",
    year: "",
    hour: "",
    min: "",
    birthplace: "",
    lat: "",
    lon: "",
    tzone: 5.5,
  });

  const currentYear = new Date().getFullYear();


  const range = (n, start = 0) => Array.from({ length: n }, (_, i) => i + start);


  const options = {
    day: ["Day", ...range(31, 1)],
    month: ["Month", ...range(12, 1)],
    year: ["Year", ...Array.from({ length: currentYear - 1960 + 1 }, (_, i) => currentYear - i)],
    hour: ["Hour", ...range(24)],
    min: ["Min", ...range(60)],
  };

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleLocationSelect = (dataToSend) => {
    setFormData((prev) => ({
      ...prev,
      birthplace: `${dataToSend.city}, ${dataToSend.state}, ${dataToSend.country}`,
      lat: Number(dataToSend.latitude),
      lon: Number(dataToSend.longitude),
    }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  setAlert(true);

  const payload = {
    name: formData.name,
    day: Number(formData.day),
    month: Number(formData.month),
    year: Number(formData.year),
    hour: Number(formData.hour),
    min: Number(formData.min),
    lat: Number(formData.lat),
    lon: Number(formData.lon),
    tzone: Number(formData.tzone),
    birthplace: formData.birthplace,
  };

  // const hash = createKundliHash(payload);
      dispatch(setdaUserForm(payload));

  // ✅ SEPARATE RESULT PAGE
  router.push(`/formpage/formresult/${slug}?`);

  setAlert(false);
};


  return (
    <section className="kundli-main-page py-5">
      <div className="kundli-img-txt col-span-2 flex md:max-w-7xl items-center justify-center bg-linear-to-r from-pink-100 to-yellow-100 shadow-xl rounded-2xl p-5">
        <div className="kundli-para text-black text-sm flex flex-col">
          <h4 className="py-1 text-xl md:text-2xl text-center uppercase font-bold">
            {t?.kform?.top || "Discover Your Future with a Free Online Personalized Kundli"}
          </h4>
          <p>
            Kundli is an astrological chart that shows the exact positions of heavenly bodies…
          </p>
        </div>
      </div>

      <div className="kundli-page mt-5 md:max-w-7xl grid grid-cols-7 gap-5 p-2">
        <div className="flex flex-col col-span-5 gap-5 w-full">
          <div className="grid grid-cols-6 gap-5 text-black">
            {/* LEFT SIDE */}
            <div className="col-span-2 flex flex-col items-center bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5">
              <Image
                src="/ds-img/ganeshji.png"
                width={100}
                height={100}
                alt="ganesh ji image"
                unoptimized
                className="hidden md:block w-58 h-52"
              />
              <div className="text-sm mt-2">
                <h4 className="text-xl md:text-2xl text-center font-semibold">
                  KUNDLI FREE ONLINE
                </h4>
                <p>Kundli is an astrological chart showing…</p>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="col-span-4 bg-[#dfc7fd6e] shadow-lg rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-center text-purple-700 mb-5">
                {t?.kform?.head || "Get Personalized Kundli - Enter Your Details"}
              </h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full">
                <CustomInput
                  label={t?.kform?.name || "Name"}
                  type="text"
                  name="name"
                  placeholder="Enter Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border-gray-300 text-sm"
                />

                {/* DOB Selects */}
                <div className="flex flex-col text-black">
                  <label className="text-sm font-medium mb-1">
                    {t?.kform?.dob || "Date of Birth"}
                  </label>

                  <div className="flex gap-3">
                    {["day", "month", "year"].map((field, idx) => (
                      <CustomSelect
                        key={idx}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        options={options[field]}
                        required
                        className="rounded-full text-black bg-white w-[80%] px-4 py-2 border-gray-300 text-sm shadow"
                      />
                    ))}
                  </div>
                </div>

                {/* Time Select */}
                <div className="flex flex-col text-black">
                  <label className="text-sm font-medium mb-1">
                    {t?.kform?.time || "Time of Birth"}
                  </label>

                  <div className="flex gap-3">
                    {["hour", "min"].map((field, idx) => (
                      <CustomSelect
                        key={idx}
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        options={options[field]}
                        required
                        className="rounded-full text-black bg-white w-[80%] px-4 py-2 border-gray-300 text-sm shadow"
                      />
                    ))}
                  </div>
                </div>

                <LocationSelector
                  placeholder={t?.kform?.placeh || "Your birth place"}
                  onSelect={handleLocationSelect}
                />

                <div className="flex justify-center">
                  <CustomButton
                    aria-label="Submit Kundli Details"
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 w-40 text-white px-4 py-2 rounded-full shadow-lg"
                  >
                    {t?.kform?.submit || "SUBMIT"}
                  </CustomButton>
                </div>
              </form>
            </div>
          </div>

          <Kundlioth />
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-2">
          <Bestsell />
          <Sidebanner />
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