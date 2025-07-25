'use client';

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFormInput } from "@/app/redux/services/formSlice";
import { useGetBirthDetailsMutation } from "@/app/redux/services/astrologyAPI";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Datepicker } from "flowbite-react"; // Import only Datepicker
import Kundlioth from "../Smcompo/Kundlioth";
import Bestsell from "../Smcompo/Bestsell";
import Kunservice from "../Smcompo/Kunservice";
import Sidebanner from "../Smcompo/Sidebanner";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../Smcompo/Callchatsec";
import CustomInput from "../Custom/CustomInput";
import CustomButton from "../Custom/CustomButton";

const Kundlimain = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [getBirthDetails] = useGetBirthDetailsMutation();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    birthTime: "",
    birthplace: "",
  });

  const [errors, setErrors] = useState({});

  const formRedux = useSelector((state) => state.form);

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
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleDateChange = (date) => {
    // Format date to YYYY-MM-DD to match existing logic
    const formattedDate = date.toISOString().split("T")[0];
    setFormData((prev) => ({
      ...prev,
      dob: formattedDate,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const [year, month, day] = formData.dob.split("-").map(Number);
      const [hour, min] = formData.birthTime.split(":").map(Number);
      const name = formData.name;
      const birthplace = formData.birthplace;
      const payload = {
        name,
        day,
        month,
        year,
        hour,
        min,
        lat: 28.6139, // Static for now
        lon: 77.2090,
        tzone: 5.5,
        birthplace,
      };

      dispatch(setFormInput(payload));

      const response = await getBirthDetails(payload).unwrap();

      router.push("/inKundli/getKundlipage");
    } catch (err) {
      console.error("❌ Birth Details API Error:", err);
    } finally {
      setLoading(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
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
                Kundli is an astrological chart that shows the exact positions of
                heavenly bodies and planets at a specific time, which is
                constructed by Vedic astrologers based on an individual's exact
                birthday, birthplace, and birth time. Kundli has the ability to
                disclose what you are genuinely meant to do. It's all about the
                positions of planets or celestial bodies at the very beginning of
                time in simple terms.
              </p>
              <p className="hidden md:block">
                One's 'Kundli,' according to Vedic Astrology, is a blueprint that
                contains information on major life milestones as well as the time
                range in which they will occur. Kundli also believes that
                everything happens for a reason and that everything in the cosmos
                operates according to cosmic rules. One's 'Kundli,' according to
                Vedic Astrology, is a blueprint that contains information on major
                life milestones as well as the time range in which they will
                occur. Kundli also believes that everything happens for a reason
                and that everything in the cosmos operates according to cosmic
                rules.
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
                <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                  <CustomInput
                    label="Name"
                    type="text"
                    name="name"
                    className="w-full p-2 mb-3 shadow-lg rounded-full text-sm text-[#666] bg-white outline-none border-none"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name..."
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

              <div className="flex items-center justify-between">
                    <div className="relative  mb-3 p">
                    <label className="block font-medium text-sm text-[#666] mb-1">
                      Date of Birth
                    </label>
             
                    <Datepicker
                      name="dob"
                      className="w-full   shadow-lg rounded-full  text-sm text-[#666] bg-red outline-none border-none focus:ring-none focus:none"
                     onChange={(date) => handleDateChange(date)}
                      required
                      placeholder="Select date"
                    />


               
                    {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
                  </div>

                  <div className="relative mb-3">
                    <label className="block font-medium text-sm text-[#666] mb-1">
                      Birth Time
                    </label>
                    <div className="absolute  inset-y-0 right-0 top-6 flex items-center pr-3.5 pointer-events-none">
                      <svg
                        className="w-4 h-4 text-gray-500 dark:text-gray-400"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div> 
                    <input
                      type="time"
                      id="birthTime"
                      name="birthTime"
                      className="bg-white  leading-none  text-gray-900 text-sm rounded-full focus:ring-none focus:border-none block w-full p-2.5 dark:bg-white   dark:text-black dark:focus:ring-none dark:focus:border-none shadow-lg"
                      min="00:00"
                      max="23:59"
                      value={formData.birthTime}
                      onChange={handleChange}
                      required
                    />
                    {errors.birthTime && <p className="text-red-500 text-sm">{errors.birthTime}</p>}
                  </div>
              </div>

                  <CustomInput
                    label="Birth Place"
                    type="text"
                    name="birthplace"
                    className="w-full p-2 mb-3 shadow-lg rounded-full text-sm text-[#666] bg-white outline-none border-none"
                    value={formData.birthplace}
                    onChange={handleChange}
                    placeholder="Enter your birth place..."
                  />
                  {errors.birthplace && <p className="text-red-500 text-sm">{errors.birthplace}</p>}

                  <CustomButton
                    type="submit"
                    disabled={loading}
                    className="bg-purple-600 w-[70%] place-self-center text-white py-2 rounded-full hover:bg-purple-700 transition"
                  >
                    {loading ? "Submitting..." : "Submit & Get Kundli"}
                  </CustomButton>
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
                <div className="kun-con">
                  <h5 className="md:text-base text-[14px] font-semibold">
                    1. What is Janam Kundli?
                  </h5>
                  <p className="md:text-sm text-[12px]">
                    Janam Kundli is called birth chart in English. It is a map of
                    the sky as seen at the time of birth. It is the basis of
                    predicting future in astrology.
                  </p>
                </div>
                <div className="kun-con">
                  <h5 className="md:text-base text-[14px] font-semibold">
                    2. Can astrology predict future accurately?
                  </h5>
                  <p className="md:text-sm text-[12px]">
                    Astrology is Vedanga and considered eye of the Vedas. Like
                    Ayurveda & Yoga, astrology and its branches like Hora, Muhurat
                    & Samhita, it is backbone of Vedas.
                  </p>
                </div>
                <div className="kun-con">
                  <h5 className="md:text-base text-[14px] font-semibold">
                    3. Which is the most accurate Kundli software?
                  </h5>
                  <p className="md:text-sm text-[12px]">
                    Most of the software use NASA algorithm for planetary position
                    calculations. For remaining calculations like Namvamsa,
                    Shodashvarga and Ashtakvarga, you can use free Dhwani Astro
                    software which is the most used Vedic astrology software on
                    Internet.
                  </p>
                </div>
                <div className="kun-con">
                  <h5 className="md:text-base text-[14px] font-semibold">
                    4. What is Navamsa chart?
                  </h5>
                  <p className="md:text-sm text-[12px]">
                    This is a division or varga. When a Rasi, i.e. zodiac sign, is
                    subdivided in nine parts in a particular order, it is called
                    Navamsa. It is sometimes considered as important as Rasi
                    itself.
                  </p>
                </div>
                <div className="kun-con">
                  <h5 className="md:text-base text-[14px] font-semibold">
                    5. What is Lagna chart?
                  </h5>
                  <p className="md:text-sm text-[12px]">
                    Lagna chart, also called Rasi chart, is the most important
                    chart in Vedic astrology. It shows Ascendant and planet's
                    position in various signs. This chart along with other
                    calculations like Vimshottari Dasa & Gochar are used to
                    predict future.
                  </p>
                </div>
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