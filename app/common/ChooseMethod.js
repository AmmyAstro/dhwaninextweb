"use client";
import React, { useRef, useEffect, useState } from "react";
import { resetCallingCode, StartCalling, } from "../redux/reducer/Calling/CallingSlice";
import { useDispatch, useSelector } from "react-redux";
import AlertLoading from "./AlertLoading";
import { getCallingRequest, resetCallingState } from "../redux/reducer/Calling/CallingResponse";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { callCode_Reset, sendRequestCall } from "../redux/reducer/Calling/callCompletSlice";
import { resetCode } from "../redux/reducer/chat/sendRequestSlice";
import { phonecallStarted, resetPhonecode } from "../redux/reducer/Calling/phonecallSlice";



export default function ChooseMethod({ onSelect, choose, sessionId, expert_id, astro_amount }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const intervalRef = useRef(null);

  const { loading, response, callingCode, errorData } = useSelector((state) => state.callingreducer);
  const { dataphonecall, phonecallloading, phonecode } = useSelector((state) => state.phonecall);
  const { userData } = useSelector((state) => state.getuserDetail);

  useEffect(() => { }, [userData]);

  useDispatch(() => {

  }, [dataphonecall])
  const { callstatus, loadingcalling } = useSelector((state) => state.callingresponse);
  useEffect(() => { }, [phonecode])
  useEffect(() => {
    const rawCallStatus = callstatus?.callstatus;


    console.log("dasd", rawCallStatus);
    if (typeof rawCallStatus === 'string') {
      try {
        const parsedCallStatus = JSON.parse(rawCallStatus);
        if (parsedCallStatus?.New_Hangup_Cause === "ANSWERED") {
          const firsttime = parsedCallStatus?.pickup_time;
          const secounttime = parsedCallStatus?.hangup_time;
          const is_promotional = userData?.user_status;
          const chatstatus = 5;
          dispatch(phonecallStarted({ sessionId, astro_amount, expert_id, is_promotional, firsttime, secounttime, chatstatus }));
          dispatch(resetCallingState());
          toast.success("Call Complted Successfully");
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
        } else if (parsedCallStatus?.New_Hangup_Cause === "AGENT_NO_ANSWER") {
          const chatstatus = 4;
          const firsttime = parsedCallStatus?.pickup_time;
          const secounttime = parsedCallStatus?.hangup_time;
          const is_promotional = userData?.user_status;
          dispatch(phonecallStarted({ sessionId, astro_amount, expert_id, is_promotional, firsttime, secounttime, chatstatus }));
           dispatch(resetCallingState());
          toast.success("Call Not Answered");
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }

        } else {
        }

      } catch (error) {

      }
    } else {

    }
  }, [callstatus?.callstatus, close]);



  useEffect(() => {
    if (phonecode === 200) {
      dispatch(resetPhonecode());
      dispatch(callCode_Reset());
      dispatch(resetCode());
      dispatch(resetCallingCode());

      close();
      router.push("/callAstro");
    }

  }, [phonecode, dispatch, router]);


  useEffect(() => {

    const callId = response?.success?.call_id;
    if (!callId) return;
    intervalRef.current = setInterval(() => {
      dispatch(getCallingRequest({ unique_call_id: String(callId) }));
    }, 1000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [response?.success?.call_id, dispatch]);


  useEffect(() => {
  }, [response, dispatch])
  const [data, setData] = useState("");
  useEffect(() => {
    callingRedirect();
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
        customer_number: "+919319490843",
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
      <AlertLoading show={phonecallloading} title="Calling..." />
    </div>
  );
}
