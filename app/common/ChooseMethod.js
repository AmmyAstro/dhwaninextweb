"use client";
import React, { useEffect, useState } from "react";
import { StartCalling } from "../redux/reducer/Calling/CallingSlice";
import { useDispatch, useSelector } from "react-redux";
import AlertLoading from "./AlertLoading";
import { getCallingRequest } from "../redux/reducer/Calling/CallingResponse";


export default function ChooseMethod({ onSelect, choose }) {
  const dispatch = useDispatch();

  const { loading, response, callingCode, errorData } = useSelector(
    (state) => state.callingreducer
  );
  const [data, setData] = useState("");
  useEffect(() => {
    // callingRedirect();
dispatch(getCallingRequest({unique_call_id:"bc4e0d60-e0f4-45ab-8bd0-c35017e4e466"}));
  }, []);
  useEffect(() => {
    if (callingCode === 200) {
      setData(response?.message);
    }
  }, [callingCode, response]);
  const callingRedirect = () => {
    dispatch(
      StartCalling({
        agent_number: "+919675760189",
        customer_number: "+919319490800",
      })
    );
  };

  return (
    <div className=" inset-0 z-50  bg-opacity-50 rounded-lg flex justify-center items-center w-full h-[55vh] mt-10 ">
      <div className="bg-[#ffffff] rounded-2xl shadow-lg w-14/15 max-w-3xl p-6 h-[70%] relative">
        <h2 className="mb-1 text-xl font-bold text-center text-purple-700">
          Phone Call Connected ...
        </h2>

        <h6 className="mb-1 font-bold text-center text-purple-400 text-blue-50">
          Status: {response ? "Call successfully placed" : "Calling Start"}
        </h6>

        <div className="grid justify-around grid-cols-1.3 gap-10 px-5">
          <button className="flex flex-col items-center p-5 transition shadow-md cursor-pointer hover:scale-102 bg-gradient-to-r from-purple-500 via-purple-300 to-purple-500 hover:bg-purple-200 rounded-xl">
            <img
              src="/prblm/phone-contact.gif"
              alt="Mobile Call"
              className="w-16 h-16 mb-2 rounded-lg"
            />
            <span className="text-xl font-semibold text-purple-800">
              Mobile Call
            </span>
          </button>
        </div>
      </div>

      <AlertLoading show={loading} title="Please Wait" />
    </div>
  );
}
