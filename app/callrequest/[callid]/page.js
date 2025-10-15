"use client";
import React, { useEffect, useState, useContext } from "react";
import CustomInput from "@/components/Custom/CustomInput";
import CustomSelect from "@/components/Custom/CustomSelect";
import { useDispatch, useSelector } from "react-redux";
import { fetchIntakeRequest } from "@/app/redux/reducer/auth/intakeSlice";
import { CustomerRequest, AlertLoading, LocationSelector } from "@/app/common";
import toast from "react-hot-toast";

import SocketContext from "@/app/context/socketContext";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useParams, useRouter } from "next/navigation";
import { localStorageHelper } from "../../../src/helpers/localStorageHelper";
import {
  resetCode,
  sendChatRequest,
} from "../../redux/reducer/chat/sendRequestSlice";


import CallRequestCard from "../../CallComponent/CallRequestCard";
import JoinRoom from "../../CallComponent/JoinRoom";
import { CallOptionModal } from "../../common";
import { IntakeFromRequest } from "@/app/redux/reducer/auth/intakeStoreSlice";
import { RequestAstrologerDetail } from "@/app/redux/reducer/astrologer/AstrologerDetail";




export default function RequestForm({ params }) {
  const { callid } = useParams();
  const astro_id = callid;

  const router = useRouter();
  const socket = useContext(SocketContext);

  const dispatch = useDispatch();

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [time, setTime] = useState("");
  const [occupation, setOccupation] = useState("");
  const [place, setPlace] = useState("");
  const [usergender, setGender] = useState("Male");

  // UI State
  const [disabled, setDisabled] = useState(false);
  const [request, setRequest] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [alert, setAlert] = useState(false);
  const [astrologer, setAstrologer] = useState(null);
  const [user, setUser] = useState("");
  const [callPopUp, setCallPopUp] = useState(false);

  const { userData } = useSelector((state) => state.getuserDetail);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {

    if (userData) {
      setUser(userData);
    }
    dispatch(fetchAstrologers());
}, [dispatch,userData]);




 const { data = [], loading } = useSelector((state) => state.intake);
  const intake_data = data?.intakedata;

useEffect(() => {
  setIsClient(true);
}, []);


  useEffect(() => {
  if (!socket) return;

  if (!intake_data || intake_data.length === 0) {
    dispatch(fetchIntakeRequest());
  }
}, [socket, intake_data, dispatch]);
  

 




  const {astrologerloading,astrologerdata:astro}= useSelector((state)=>state.astrologerdetail);
useEffect(() => {
 dispatch(RequestAstrologerDetail({astro_id: parseInt(astro_id)}))
 }, [dispatch,astro_id]);
 useEffect(() => {
    if (astro) {
      setAstrologer(astro);
    }
  }, [astro]);

  const {
    loading: dataloading,
    chatData = [],
    chatStatusCode,
  } = useSelector((state) => state.send_request_chat);

  useEffect(() => {
    const intakesingledata = data?.intakedata?.[0] || null;
    setName(intakesingledata?.name || "");
    setPhone(intakesingledata?.mobile || "");
    setDob(intakesingledata?.dob || "");
    setTime(intakesingledata?.btime || "");
    setOccupation(intakesingledata?.occupation || "");
  }, [data]);
  const sendRequest = (e) => {
    e.preventDefault();
    if (!name || !phone || !dob || !time || !occupation) {
      toast.error("Please enter valid input");
    } else {
      setAlert(true);
      const expert_id = parseInt(astro_id);
      const user_name = name || "";
      const request_type = "call";
      const astro_charge = astrologer?.disc_call_charge || 0;
      const user_amount = userData?.balance_amount || 0;
      const is_promotional = userData?.user_status;
      dispatch(
        sendChatRequest({
          expert_id,
          user_name,
          request_type,
          astro_charge,
          user_amount,
          is_promotional
        })
      );

    }
  }



useEffect(() => {
  if (chatStatusCode === 200) {
    const roomid = chatData?.chatId;
    setRoomId(roomid);
    const requesttype = "call";
    const intakedata = {
      name,
      gender: usergender,
      dob,
      btime: time,
      occupation,
      birth_place: place,
      mobile: phone,
      chatid: roomid,
      request_type: requesttype
    };
    dispatch(IntakeFromRequest({ intakedata }));
    setCallPopUp(true);
  }
}, [chatStatusCode, chatData, dispatch, name, usergender, dob, time, occupation, place, phone]);

  const gender = ["Male", "Female", "Other"];
  const occupation_list = [
    "Private Job",
    "Govt Job",
    "Own Business",
    "College Student",
    "None of the Above",
  ];
  const handleLocationSelect = (location) => {
    setPlace(location || "");
  };
  const SelectMethod = (method) => {
    if (method == "webcall") {
      const messageData = {
        message: " sent a webcall request!",
        userName: name || "Unknown",
        gender: usergender || "",
        dateOfBirth: dob || "",
        timeOfBirth: time || "",
        occupation: occupation || "Unknown",
        location: place || "",
        phoneNumber: "**********",
        room_id: roomId || "",
        astro_id: astro_id || "",
        user_id: user?.id || "",
        is_promotional: true,
        astro_name: astrologer?.full_name || "",
        maximum_time: chatData?.chatTime || 0,
      };
      socket.emit("call_request", messageData);
      const astrlogerdata = {
        astro_id: astro_id,
        status: 2,
      }
      socket.emit("astrologer_request", astrlogerdata);
    }

  }


  return (
    <div className="relative w-full">
      {!request ? (
        <div className="flex items-start justify-center gap-5 px-10 my-10">
          <div className="relative z-10 w-full max-w-5xl overflow-hidden bg-white border border-gray-200 shadow-lg rounded-2xl">
            <div className="bg-[#2e0854] py-4 px-6 rounded-t-2xl">
              <h2 className="text-xl font-semibold text-center text-white">
                Request to Astrologer
              </h2>
            </div>

            <form
              onSubmit={sendRequest}
              className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3"
            >
              <div className="flex flex-col">
                <CustomInput
                  label="Name"
                  placeholder="amrendra"
                  className="w-full text-black border border-gray-500 focus:border-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-700">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center w-full gap-2 overflow-hidden rounded-md">
                  <span className="w-[30%] px-2 py-1 text-black bg-gray-100 border-b rounded-full">
                    🇮🇳 +91
                  </span>
                  <CustomInput
                    type="tel"
                    placeholder="9319490836"
                    className="w-full text-black border-b border-gray-500 focus:border-none"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-700">
                  Gender <span className="text-red-500">*</span>
                </label>
                <CustomSelect
                  variant={"full"}
                  name="Gender"
                  options={[, ...gender]}
                  required
                  className="w-full text-black border border-gray-500 focus:border-none"
                  onChange={(e) => setGender(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <CustomInput
                  label="Birth Date"
                  type="date"
                  className="w-full text-black border-b border-gray-500 focus:border-none"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <CustomInput
                  label="Birth Time"
                  type="time"
                  className="w-full text-black border-b border-gray-500 focus:border-none"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-700">
                  Occupation <span className="text-red-500">*</span>
                </label>
                <CustomSelect
                  variant={"full"}
                  name="Occupation"
                  onChange={(e) => setOccupation(e.target.value)}
                  options={[, ...occupation_list]}
                  required
                  className="w-full text-black border border-gray-500 focus:border-none"
                />
              </div>

              <div className="flex flex-col md:col-span-3">


                <LocationSelector placeholder="Your birth place/location"
                  onSelect={handleLocationSelect} />
              </div>

              <div className="mt-4 text-center md:col-span-3">
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-black transition bg-yellow-400 rounded-full shadow-md hover:bg-yellow-500"
                  disabled={disabled}
                >
                  Send chat Request to Astrologer {astrologer?.full_name || ""}
                </button>
              </div>
            </form>
          </div>

          {isClient &&  intake_data && (
            <div className="flex flex-col text-black recent-container">
              <h2 className="recent-heading">Continue With Recent Profiles</h2>
              {intake_data.map((item, index) => (
                <CustomerRequest
                  key={item.id}
                  name={item?.name}
                  location={item?.birth_place}
                  dob={item?.dob}
                  time={item?.btime}
                  index={index}
                  onClick={sendRequest}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="w-[70%] place-self-center">
          <CallRequestCard
            room_Id={roomId}
            astro_Name={astrologer?.full_name || ""}
            user_Id={user?.id}
            astroimage={astrologer?.profile_image || ""}
            astro_id={astrologer?.id || ""}
            chat_time={chatData?.chatTime}
            experts_price={astrologer?.disc_chat_charge}
          />
        </div>
      )}

      <AlertLoading show={dataloading} title="Chat Request..." />
       <AlertLoading show={astrologerloading} title="Fetch Astrologer..." />


      {callPopUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000d1] bg-opacity-50">
          <div className="relative z-60 w-[40%]">
            <CallOptionModal
              closeModal={() => setCallPopUp(false)}
              onSelectMethod={SelectMethod}
              room_Id={roomId || 0} time={chatData?.chatTime / 60} astro_Name={astrologer?.full_name}
              astro_id={astro_id}
              astro_price={astrologer?.disc_call_charge}
              is_promotional={userData?.user_status}

            />


          </div>
        </div>
      )}
    </div>
  );
}