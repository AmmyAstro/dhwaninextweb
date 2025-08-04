'use client';

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFormInput } from "@/app/redux/services/formSlice";
import { useGetBirthDetailsMutation } from "@/app/redux/services/astrologyAPI";
import { useRouter } from "next/navigation";
import Image from "next/image";

import Kundlioth from "../Smcompo/Kundlioth";
import Bestsell from "../Smcompo/Bestsell";
import Kunservice from "../Smcompo/Kunservice";
import Sidebanner from "../Smcompo/Sidebanner";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../Smcompo/Callchatsec";

const Kundlimain = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const formRedux = useSelector((state) => state.form);
  const [getBirthDetails] = useGetBirthDetailsMutation();

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    birthTime: "",
    birthplace: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const err = {};
    if (!formData.name) err.name = "Name is required";
    if (!formData.dob) err.dob = "Date of Birth is required";
    if (!formData.birthTime) err.birthTime = "Birth Time is required";
    if (!formData.birthplace) err.birthplace = "Birth Place is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const [year, month, day] = formData.dob.split("-").map(Number);
      const [hour, min] = formData.birthTime.split(":").map(Number);

      const payload = {
        name: formData.name,
        day,
        month,
        year,
        hour,
        min,
        lat: 28.6139, // Static for now
        lon: 77.2090,
        tzone: 5.5,
        birthplace: formData.birthplace,
      };

      dispatch(setFormInput(payload));
      const response = await getBirthDetails(payload).unwrap();
      router.push("/inKundli/getKundlipage");
    } catch (err) {
      console.error("❌ Birth Details API Error:", err);
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="kundli-main-page py-5">
      <div className="kundli-page md:max-w-7xl justify-self-center flex flex-col gap-5 items-center justify-center p-2">
        <div className="head-wrap kundloi-top flex flex-col bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
          <h4 className="py-1 md:pb-4 text-xl md:text-2xl text-[#000] text-center font-semibold">
            KUNDLI FREE ONLINE
          </h4>
          <div className="kundli-img-txt flex items-start justify-between gap-10">
            <Image
              alt="ganesh ji image"
              className="kundli-imgs hidden md:block w-80 h-50 rounded-lg"
              loading="lazy"
              width={100}
              height={100}
              src="/ds-img/ganeshji-img.jpg"
            />
            <div className="kundli-para flex flex-col text-[#000] text-sm md:text-sm">
              <p>
                Kundli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time...
              </p>
            </div>
          </div>
        </div>

        <div className="kundli-sec-side-item w-full">
          <div className="kundli-side flex flex-col md:grid grid-cols-4 gap-5">
            <div className="kundli-section col-span-3 flex flex-col gap-5">
              <div className="w-full md:w-1/2 p-4 bg-purple-200 shadow-lg rounded-lg place-self-center">
                <h2 className="text-xl font-semibold mb-6 text-center text-purple-700">
                  Enter Your Birth Details
                </h2>
                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-md shadow-sm text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-md shadow-sm text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Birth Time</label>
                    <input
                      type="time"
                      name="birthTime"
                      value={formData.birthTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-md shadow-sm text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Birth Place</label>
                    <input
                      type="text"
                      name="birthplace"
                      value={formData.birthplace}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-md shadow-sm text-sm"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md shadow"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit"}
                  </button>
                </form>

                <div className="mt-6 p-4 bg-gray-100 rounded text-xs text-gray-700">
                  <strong>Redux Form State:</strong>
                  <pre>{JSON.stringify(formRedux, null, 2)}</pre>
                </div>
              </div>

              <div className="head-wrap kundli-cont flex flex-col gap-2 text-[#000] p-5 shadow-lg rounded-lg">
                <h5 className="md:text-xl text-base font-semibold text-center">
                  Know more about :
                </h5>
                {/* ... Other content (static text) ... */}
              </div>

              <Kundlioth />
            </div>

            <div className="side-sec">
              <div className="k-side-top w-full border-0 rounded-lg flex flex-col gap-5">
                <Bestsell />
                <Kunservice />
                <Sidebanner />
              </div>
            </div>
          </div>

          <Freereport />
          <Recastro />
        </div>
      </div>

      <FAQue />
      <Callchatsec />
    </section>
  );
};

export default Kundlimain;
