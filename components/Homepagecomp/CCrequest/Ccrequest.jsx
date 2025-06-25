"use client";
import React, { useEffect, useState, useContext } from "react";
import Image from "next/image";
import CustomInput from "@/components/Custom/CustomInput";
import CustomSelect from "@/components/Custom/CustomSelect";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "next/navigation";
import { fetchIntakeRequest } from "@/app/redux/reducer/auth/intakeSlice";
import { CustomerRequest, AlertLoading } from "@/app/common";
import toast from "react-hot-toast";
import { ChatRequestCard } from "@/app/ChatComponent";
import SocketContext from "@/app/context/socketContext";
import { fetchAstrologers } from "@/app/redux/reducer/astrologer/astrlogerSlice";
import { useParams } from "next/navigation";
import { localStorageHelper } from "../../../src/helpers/localStorageHelper";

export default function RequestForm() {
  // const { main } = useParams();
  // const astro_id = main?.[2]; // "3"

   const searchParams = useSearchParams();
  const astro_id = searchParams.get("astro_id");

  console.log("astro_id:", astro_id);

  const socket = useContext(SocketContext);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [time, setTime] = useState(""); 
  const [occupation, setOccupation] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [request, setRequest] = useState(false);
  const [roomId, setRoomId] = useState("AKASH1235");
  const [alert, setAlert] = useState(false);
  const [astrologer, setAstrologer] = useState(null);

  const dispatch = useDispatch();
  const storedUserData = localStorageHelper.getItem("user_detail");
  const [userData, setUserData] = useState(storedUserData);


  useEffect(() => {
    dispatch(fetchAstrologers());
  
    if (userData?.id) {


      const userId=userData?.id;
   
      dispatch(fetchIntakeRequest({userId}));
    }
  }, [userData]);

  useEffect(() => {

    if (!socket) return;
  
   
  }, [socket]);
  const { data = [], loading } = useSelector((state) => state.intake);
  const intake_data = data?.intakedata;

  console.log("intake",intake_data);

  

  const { data: astrologerRawData = [] } = useSelector(
    (state) => state.astrologerReducer
  );

  const astrologerData = astrologerRawData?.find((item) => item.id == astro_id);
  useEffect(() => {
    if (astrologerData) {
      setAstrologer(astrologerData);
    }
  }, [astrologerData]);

  useEffect(() => {
    const intakesingledata = data?.intakedata?.[0] || null;

    setName(intakesingledata?.name || "");
    setPhone(intakesingledata?.mobile || "");
    setDob(intakesingledata?.dob || "");
    setTime(intakesingledata?.btime || "");
    setOccupation(intakesingledata?.occupation || "");
  }, [data]);

  const sendRequest = () => {
    if (
      name == "" ||
      phone == "" ||
      dob == "" ||
      time == "" ||
      occupation == ""
    ) {
      toast.error("Please enter a valid Input");
    } else {
      setAlert(true);

      socket.emit("chat_request", {
        message: "John Doe has sent a chat request!",
        userName: "John Doe",
        gender: "Male",
        dateOfBirth: "1990-01-15",
        timeOfBirth: "14:30",
        occupation: "Software Engineer",
        location: "San Francisco, CA",
        phoneNumber: "+1-555-123-4567",
        room_id: roomId,
        astro_id: "1740",
        user_id: "user_789xyz",
        is_promotional: true,
        astro_name: "Astro Sophia",
        maximum_time: 30, // in minutes
      });
      setTimeout(() => {
        setAlert(false);
        setRequest(true);
      }, 500);

      setDisabled(true);
    }
  };

  const gender = ["Male", "Female", "Other"];
  return (
    <div>
      {!request ? (
        <div className="flex items-start justify-center gap-5 px-4 my-10 ">
          <div className="w-full max-w-5xl overflow-hidden bg-white border border-gray-200 shadow-lg rounded-2xl">
            <div className="bg-[#2e0854] py-4 px-6 rounded-t-2xl">
              <h2 className="text-xl font-semibold text-center text-white">
                Request to Astrologer
              </h2>
            </div>

            <form className="grid grid-cols-1 gap-4 p-6 md:grid-cols-3">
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

                        <CustomSelect variant={"full"}
                            name="Gender"
                            // value={formData.day}
                            // onChange={handleChange}
                            options={[ ,...gender]}
                            required
                            className="w-full border focus:border-none border-gray-500 text-black"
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
                <CustomInput
                  label="Occupation"
                  placeholder="Your occupation"
                  className="w-full text-black border-b border-gray-500 focus:border-none"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                />
              </div>

              <div className="flex flex-col md:col-span-3">
                <CustomInput
                  label="Birth Place"
                  placeholder="Your birth place/location"
                  className="w-full text-black border border-gray-500 focus:border-none"
                  required
                />
              </div>

              <div className="mt-4 text-center md:col-span-3">
                <button
                  type="submit"
                  className="px-6 py-2 font-semibold text-black transition bg-yellow-400 rounded-full shadow-md hover:bg-yellow-500"
                  onClick={sendRequest}
                  disabled={disabled}
                >
                  Send chat Request to Astrologer {astrologer?.full_name || ""}
                </button>
              </div>
            </form>
          </div>

          <div className="flex flex-col text-black recent-container">
            <h2 className="recent-heading">Continue With Recent Profiles</h2>

            {intake_data?.map((item, index) => {
              return (
                <CustomerRequest
                  key={item.id}
                  name={item?.name}
                  location={item?.birth_place}
                  dob={item?.dob}
                  time={item?.btime}
                  index={index}
                  onClick={sendRequest}
                />
              );
            })}
          </div>

             <div className="profile-card">
            <Image src="/ds-img/anvi.svg" alt="Priya Verma" width={60} height={60} className="profile-img" />
            <div className="profile-info">
              <span className="profile-name">Priya Verma</span>
              <span className="profile-time">10-08-1998</span>
              <span className="profile-address">Delhi, India</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold text-green-600">Request Sent Successfully!</h2>
        </div>
      )}
    </div>
  );
}
