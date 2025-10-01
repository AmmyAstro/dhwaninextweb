'use client';

import CustomButton from "../Custom/CustomButton";
import { useRouter } from "next/navigation";
import UserDetFD from "../Smcompo/UserDetFD";
import { useDispatch, useSelector } from "react-redux";
import { setMatchData } from "../../app/redux/services/daUserFormSlice";

export default function Formdcalc({ slug }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const matchData = useSelector((state) => state.daUserForm.matchForm);

  const handleBoyChange = (e) => {
    dispatch(
      setMatchData({
        boyData: { ...matchData.boyData, [e.target.name]: e.target.value },
        girlData: matchData.girlData,
      })
    );
  };

  const handleGirlChange = (e) => {
    dispatch(
      setMatchData({
        boyData: matchData.boyData,
        girlData: { ...matchData.girlData, [e.target.name]: e.target.value },
      })
    );
  };


  const handleBoyLocationSelect = (loc) => {
    dispatch(
      setMatchData({
        boyData: {
          ...matchData.boyData,
          birthplace: loc.label,   
          lat: loc.lat,
          lon: loc.lon,
        },
        girlData: matchData.girlData,
      })
    );
  };

 
  const handleGirlLocationSelect = (loc) => {
    dispatch(
      setMatchData({
        boyData: matchData.boyData,
        girlData: {
          ...matchData.girlData,
          birthplace: loc.label,
          lat: loc.lat,
          lon: loc.lon,
        },
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !matchData?.boyData?.name ||
      !matchData?.girlData?.name ||
      !matchData?.boyData?.dob ||
      !matchData?.girlData?.dob
    ) {
      alert("⚠️ Please fill the form first.");
      return;
    }

    const payload = {
      boyData: matchData.boyData,
      girlData: matchData.girlData,
    };
    // console.log("✅ Payload for APIxxxxxxxxxxxxxxxxxxxxxxxxxxxxx:", payload);

    router.push(`/doubleform/doubleresult/${slug}`);
  };

  return (
    <div className="basic-kundli-charts pt-3 max-w-6xl flex flex-col gap-3 md:col-span-4 items-center">
      <div className="h-f-par flex flex-col gap-3 items-center justify-center place-self-center w-[95%] md:w-[100%] bg-gradient-to-r from-pink-100 to-yellow-100 shadow-lg rounded-lg p-5">
        <h5 className="text-xl md:text-xl text-[#000] font-semibold">
          <span className="text-red-500">Test Compatibility</span> - Free Calculator
        </h5>
        <span className="text-[#000] text-sm">
          Generate a brief report on the dynamics between two individuals.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="basic-details-main w-full">
        <div className="flex flex-col gap-5 w-full p-5 shadow-lg rounded-lg">
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <UserDetFD
              title="Boy's Details"
              formData={matchData.boyData || {}}   
              handleChange={handleBoyChange}
              handleLocationSelect={handleBoyLocationSelect}
            />
            <UserDetFD
              title="Girl's Details"
              formData={matchData.girlData || {}}  
              handleChange={handleGirlChange}
              handleLocationSelect={handleGirlLocationSelect}
            />
          </div>

          <CustomButton
            type="submit"
            className="mt-4 w-[30%] place-self-center"
            variant="purple"
          >
            Check Compatibility
          </CustomButton>
        </div>
      </form>
    </div>
  );
}
