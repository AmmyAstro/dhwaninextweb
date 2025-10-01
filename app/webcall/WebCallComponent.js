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
import { AlertLoading } from "../common";
import { resetCode } from "../redux/reducer/chat/sendRequestSlice";


export default function WebCallComponent() {
  const dispatch = useDispatch();
  const router = useRouter();

  const containerRef = useRef(null);
  const zpRef = useRef(null);
  const intervalRef = useRef(null);
  const chatParamsRef = useRef({});

  const [timeLeft, setTimeLeft] = useState(0);
  const [lowalert, setLowAlert] = useState(false);
  const [loadingState, setLoadingState] = useState(false);
  const [chatParams, setChatParams] = useState({});

  const searchParams = useSearchParams();
  const encryptedData = searchParams.get("data");

  const { data = [], loading } = useSelector((state) => state.intake);
  const intake_data = data?.intakedata;
  const socket = useContext(SocketContext);

  const { responseData, chatCode } = useSelector((state) => state.call_completed);


  useEffect(() => {
    chatParamsRef.current = chatParams;
  }, [chatParams]);


  useEffect(() => {
    if (encryptedData) {
      const params = decryptData(encryptedData) || {};
      setChatParams(params);
      if (params?.chattime) {
        setTimeLeft(params.chattime * 60);
      }
    }
  }, [encryptedData]);
const comchat = useCallback(() => {
  if (!chatParamsRef.current) return;

  const { roomId, astro_id, astro_price, is_promotional } = chatParamsRef.current;

  socket.emit("compltedchat", { room_id: roomId, astro_id }, (response) => {
    console.log("Chat completion acknowledged", response);
  });

  setLoadingState(true);

  dispatch(
    sendRequestCall({
      sessionId: roomId,
      astro_amount: astro_price,
      expert_id: astro_id,
      is_promotional,
    })
  );
}, [dispatch,socket]);



  useEffect(() => {
    const { roomId } = chatParams;
    if (roomId) {
      socket.emit("join_Chat", {
        username: "customer",
        room_id: roomId,
        joinpersonid: 1723,
      });
    }
  }, [chatParams,socket]);


  useEffect(() => {
    const handleChatCompleted = () => {
      const { roomId, astro_id, astro_price, is_promotional } = chatParamsRef.current;
      const sessionId = roomId;
      const expert_id = astro_id;
      const astro_amount = astro_price;

      setLoadingState(true);
      dispatch(sendRequestCall({ sessionId, astro_amount, expert_id, is_promotional }));
    };

    socket.on("compltedchat", handleChatCompleted);
    return () => {
      socket.off("compltedchat", handleChatCompleted);
    };
  }, [socket,dispatch]);

const startTimer = useCallback(() => {
  if (intervalRef.current) return;

  intervalRef.current = setInterval(() => {
    setTimeLeft((prevTime) => {
      if (prevTime <= 1) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        return 0;
      }

      if (prevTime === 20) chatOpenPopup();
      if (prevTime === 2) comchat();

      return prevTime - 1;
    });
  }, 1000);
}, [comchat]); 


useEffect(() => {
  startTimer();
  return () => clearInterval(intervalRef.current);
}, [startTimer]);


  useEffect(() => {
    if (chatParams?.roomId && chatParams?.chattime) {
      startTimer();
    }

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [chatParams,startTimer]);

  useEffect(() => {
    if (!chatParams.roomId || !chatParams.astroname) return;

    const loadZego = async () => {
      const { ZegoUIKitPrebuilt } = await import("@zegocloud/zego-uikit-prebuilt");

      const appID = Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID);
      const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET;

      const userID = String(Math.floor(Math.random() * 10000));
      const userName = chatParams.astroname + userID;

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        chatParams.roomId,
        userID,
        userName
      );

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zpRef.current = zp;

      zp.joinRoom({
        turnOnMicrophoneWhenJoining: true,
        turnOnCameraWhenJoining: false,
        showMyCameraToggleButton: false,
        showMyMicrophoneToggleButton: true,
        showAudioVideoSettingsButton: false,
        showScreenSharingButton: false,
        showTextChat: true,
        showUserList: true,
        showLeaveRoomButton: true,
        maxUsers: 2,
        layout: "Auto",
        showLayoutButton: true,
        showPreJoinView: false,
        container: containerRef.current,
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        onLeaveRoom: () => {
          comchat();
        },
      });
    };

    loadZego();
  }, [chatParams,comchat]);


  useEffect(() => {
    if (chatCode === 200) {
      dispatch(callCode_Reset());
      dispatch(resetStatusCode());
      dispatch(resetCode());
      toast.success("Call End successfully!");
      setLoadingState(false);
      if (zpRef.current) {
        zpRef.current.destroy();
        router.push("/callAstro");
      }
    }
  }, [chatCode, dispatch, router]);

  const chatOpenPopup = () => {
    setLowAlert(true);
  };

  const lowBalance = () => {
    setLowAlert(false);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {lowalert && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="p-6 bg-white rounded-lg shadow-lg max-w-sm w-full text-center">
            <h2 className="text-xl font-semibold text-red-500">
              Your wallet balance is low.
            </h2>
            <p className="mt-2 text-gray-600">
              Please recharge your wallet to continue chatting with the astrologer.
            </p>

            <div className="flex justify-center gap-4 mt-4">
              <button
                className="px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600"
                onClick={lowBalance}
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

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

      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />

      <AlertLoading show={loadingState} title="Please wait CHAT PROCESSING...." />
    </div>
  );
}
