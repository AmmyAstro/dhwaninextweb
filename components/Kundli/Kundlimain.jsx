"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setdaUserForm } from "@/app/redux/services/daUserFormSlice";
import { useGetBirthDetailsMutation } from "@/app/redux/services/astrologyAPI";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Kundlioth from "../Smcompo/Kundlioth";
import Bestsell from "../Smcompo/Bestsell/Bestsell";
import Sidebanner from "../Smcompo/Sidebanner";
import Freereport from "../Smcompo/Freereport";
import Recastro from "../Smcompo/Recastro";
import FAQue from "../FAQue";
import Callchatsec from "../Smcompo/Callchatsec";
import CustomInput from "../Custom/CustomInput";
import CustomButton from "../Custom/CustomButton";
import { AlertLoading, LocationSelector } from "@/app/common";
import { useLanguage } from "@/app/context/LangContext";
const Kundlimain = () => {
  const { messages: t } = useLanguage();

  const dispatch = useDispatch();
  const router = useRouter();
  const formRedux = useSelector((state) => state.daUserForm);
  const [getBirthDetails] = useGetBirthDetailsMutation();



  const [alert, setAlert] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    birthTime: "",
    birthplace: "",
    lat: "",
    lon: "",
    tzone: 5.5,
  });

  const [errors, setErrors] = useState({});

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


  const handleLocationSelect = (locationObj) => {
    // console.log("Locationxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx:", locationObj);
    setFormData((prev) => ({
      ...prev,
      birthplace: `${locationObj.city}, ${locationObj.state}, ${locationObj.country}`,
      lat: Number(locationObj.latitude),
      lon: Number(locationObj.longitude),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(true);

    if (!validateForm()) return;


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
        lat: formData.lat,
        lon: formData.lon,
        tzone: formData.tzone,
        birthplace: formData.birthplace,
      };

      // console.log("XXXXXXXXXXXXXXXXXXXXXXXXXXXXX Payload:", payload);

      dispatch(setdaUserForm(payload));

      await getBirthDetails(payload).unwrap();


   router.push(
  `/inKundli/getKundlipage` +
  `?day=${day}` +
  `&month=${month}` +
  `&year=${year}` +
  `&hour=${hour}` +
  `&min=${min}` +
  `&lat=${formData.lat}` +
  `&lon=${formData.lon}` +
  `&tzone=${formData.tzone}`
);

      setAlert(false);

    } catch (err) {
      // console.error("XXXXXXXXXXXXXXXXXXXXXXXXXXBirth Details API Error:", err);
    } finally {
      setAlert(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  // if (loading) return <div className="flex justify-center flex-col gap-4 items-center h-32">
  //   <span className="loader-all"></span>
  //   <span className="ml-3 text-purple-600 font-medium">Loading Reports...</span>
  // </div>

  return (
    <section className="kundli-main-page py-5">
      <div className="kundli-img-txt col-span-2 flex md:max-w-7xl  items-center justify-center bg-linear-to-r from-pink-100 to-yellow-100 shadow-xl rounded-2xl p-5">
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
            {t?.kform?.top || "Discover Your Future with a Free Online Personalized Kundli"}
          </h4>
          <p>
            Kundli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time... undli is an astrological chart that shows the exact positions of heavenly bodies and planets at a specific time
          </p>
        </div>
      </div>

      <div className="kundli-page mt-5 md:max-w-7xl grid grid-cols-7  gap-5 items-start justify-center p-2">
        <div className="flex flex-col col-span-5 gap-5 w-full">

          <div className="  grid grid-cols-6 gap-5 text-black kundloi-top   ">

            <div className="kundli-img-txt col-span-2 flex flex-col items-center  bg-linear-to-r from-pink-100 to-yellow-100 shadow-lg rounded-2xl p-5">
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

            <div className=" w-full relative  col-span-4 p-4 bg-purple-200 shadow-lg rounded-2xl place-self-center">
              <h2 className="text-xl mt-3 font-semibold mb-5 text-center text-purple-700">
                {t?.kform?.head || "Get Personalized Kundli - Enter Your Details"}              </h2>

              <form
                onSubmit={handleSubmit}
                className="max-w-md mx-auto flex flex-col gap-4 px-4"
              >
                {/* {loading && (
                  <div className=" flex justify-center flex-col gap-4 items-center h-32">
                    <span className="loader-all"></span>
                    <span className="ml-3 text-purple-600 font-medium">Loading Kundli...</span>
                  </div>
                )} */}

                <CustomInput
                  label={t?.kform?.name || "Name"}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <CustomInput
                  label={t?.kform?.dob || "Date of Birth"}
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />

                <CustomInput
                  label={t?.kform?.time || "Birth Time"}
                  type="time"
                  name="birthTime"
                  value={formData.birthTime}
                  onChange={handleChange}
                  required
                />

                <LocationSelector
                  placeholder={t?.kform?.placeh || "Your birth place/location"}
                  onSelect={handleLocationSelect}
                />

                {errors.location && (
                  <p className="text-red-500 text-sm">{errors.location}</p>
                )}

                <CustomButton aria-label="Submit Kundli Form"
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 w-40 text-white px-4 py-2 justify-center place-self-center self-center flex rounded-full shadow-lg"
                  disabled={loading}
                >
                  {loading ? `${t?.kform?.subi || "Submitting..."}` : `${t?.kform?.submit || "Submit"}`}
                </CustomButton>
              </form>


            </div>
          </div>

          <Kundlioth />

        </div>

        <div className="kundli-sec-side-item col-span-2 w-full">
          <div className="kundli-side rounded-2xl    gap-5">

            <div className="side-sec ">
              <div className="k-side-top  border-0  flex flex-col gap-5">
                <Bestsell />
                {/* <Kunservice /> */}
                <Sidebanner />
              </div>
            </div>
          </div>


        </div>
        <AlertLoading show={alert} title="Kundli Generate..." />

      </div>
      <Freereport />
      <Recastro />
      <FAQue />
      <Callchatsec />
    </section>
  );
};

export default Kundlimain;
