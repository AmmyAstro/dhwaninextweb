"use client";
import React, { useContext, useEffect, useRef, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { decryptData } from "../helper/cryptoHelper";
import SocketContext from "../context/socketContext";
import { getUserFetch } from "../redux/reducer/auth/userSlice";

import { resetStatusCode } from "../redux/reducer/auth/authSlice";
import { callCode_Reset, sendRequestCall } from "../redux/reducer/Calling/callCompletSlice";




export default function VideoCall() {

  const dispatch = useDispatch();

  const router = useRouter();

  const containerRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const { data = [], loading } = useSelector((state) => state.intake);
  const intake_data = data?.intakedata;
  const socket = useContext(SocketContext);

  const [chatParams, setChatParams] = useState({});


  const searchParams = useSearchParams();
  const encryptedData = searchParams.get("data");

  const { responseData, chatCode } = useSelector(
    (state) => state.call_completed
  );
  useEffect(() => {
    if (encryptedData) {
      const params = decryptData(encryptedData) || {};
      setChatParams(params);
      if (params?.chattime) {

        console.log("xax",params.chattime);
        setTimeLeft(params.chattime);
      }
    }
  }, [encryptedData]);

  const { roomId, astroname, astro_id, astro_price, is_promotional } = chatParams;
  useEffect(() => {
    const handleChatCompleted = () => {
      const sessionId = roomId;
      const expert_id = astro_id;
      const astro_amount = astro_price;
      dispatch(sendRequestCall({ sessionId, astro_amount, expert_id, is_promotional }));
    };
    socket.on("complted_chat", handleChatCompleted);
    return () => {
      socket.off("complted_chat", handleChatCompleted);
    };
  }, [socket,roomId, astroname, astro_id, astro_price, is_promotional]);



  useEffect(() => {
    if (chatCode === 200) {
      dispatch(callCode_Reset());
     dispatch(resetStatusCode());
      toast.success("Call End successfully!");
      router.push('/callAstro');

    }
  }, [chatCode, dispatch, router]);





  const comchat = () => {
    socket.emit("complted_chat", { room_id: roomId }, (response) => { });



  };
  useEffect(() => {
  }, [intake_data])
  useEffect(() => {
    if (!roomId || !astroname) return;
    const loadZego = async () => {
      const { ZegoUIKitPrebuilt } = await import(
        "@zegocloud/zego-uikit-prebuilt"
      );

      const appID = Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID);
      const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;

      const userID = String(Math.floor(Math.random() * 10000));
      const userName = astroname + userID;



      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomId,
        userID,
        userName
      );


      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zp.joinRoom({
        turnOnMicrophoneWhenJoining: true,
        turnOnCameraWhenJoining: false,
        showMyCameraToggleButton: false,
        showMyMicrophoneToggleButton: true,
        showAudioVideoSettingsButton: false,
        showScreenSharingButton: false,
        showTextChat: false,
        showUserList: false,
        maxUsers: 2,
        layout: "Auto",
        showLayoutButton: false,
        showPreJoinView: false,
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        onLeaveRoom: () => {
          comchat();

        }
      });

      const leaveTimeout = setTimeout(() => {
        zp.leaveRoom();
        alert("Call ended due to time limit.");
      }, 600000);

      return () => clearTimeout(leaveTimeout);
    };

    loadZego();
  }, [roomId, astroname]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: "10px 15px",
          backgroundColor: "#000",
          color: "#fff",
          borderRadius: "8px",
          fontSize: "16px",
          zIndex: 10,
        }}
      >
        Calling Time: {formatTime(timeLeft)}
      </div>

      {/* <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          padding: "10px 15px",
          backgroundColor: "#000",
          color: "#fff",
          borderRadius: "8px",
          fontSize: "16px",
          zIndex: 10,
        }}
      >
        User Information: {formatTime(timeLeft)}
      </div> */}
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
