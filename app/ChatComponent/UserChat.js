import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useContext,
} from "react";
import axios from "axios";
import { FaReplyAll } from "react-icons/fa";
import SocketContext from "../context/socketContext";
import { AlertLoading } from "../common";
import Script from "next/script";
import { useDispatch, useSelector } from "react-redux";
import "react-medium-image-zoom/dist/styles.css";
import imageCompression from "browser-image-compression";
import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import toast from "react-hot-toast";

import CustomButton from "../../components/Custom/CustomButton";

/* Redux actions (kept as in your original file) */
import {
  sendPaymentDetail,
  resetStatusCode,
} from "../redux/reducer/payment/rechargeSlice";
import { sendTempChatRequest, StatusCodereset } from "../redux/reducer/chat/TempSlice";
import { useRouter } from "next/navigation";
import { sendRequestChat, chatCode_Reset } from "../redux/reducer/chat/chatCompletSlice";
import { resetChatAlertData, resetOpenCode } from "../redux/reducer/chat/ChatAlertSlice";
import { getUserFetch } from "../redux/reducer/auth/userSlice";
import { resetCode } from "../redux/reducer/chat/sendRequestSlice";
import { setIdRequest } from "../redux/reducer/chat/idSlice";
import { hideChatButton } from "../redux/reducer/chat/chatButton";
import { createReviewRequest, resetReviewState } from "../redux/reducer/auth/reviewSlice";


// import { chathistoryurl, snederImgUrl, recieverImgUrl } from "../context/api";

const WELCOME_MESSAGES = [
  {
    sender: "Astrologer",
    message: "नमस्ते!🙏🙏! How can I help you?",
    image: null,
  },
];

const UserChat = ({
  room_Id,
  astro_Name,
  astro_Image,
  chattime,
  user_Id,
  astroid,
  astro_price,
  userIntakeId,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();

  /* Redux slices */
  const { statusCode } = useSelector((s) => s.recharge_payment);
  const { responseData, chatCode, loading: chatloading } = useSelector((s) => s.chat_completed);
  const { status_Code, dueTime } = useSelector((s) => s.temp_chat);
  const { userData: userChatData } = useSelector((s) => s.getuserDetail);
  const { data = [] } = useSelector((s) => s.intake);
  const intake_data = data?.intakedata || [];
  const intakerecord = intake_data.find((item) => item.id === userIntakeId) || {};
  const { data: getintake } = useSelector((s) => s.getintakedata);
  const { loading: reviewloading, success } = useSelector((s) => s.review);

  /* Context */
  const socket = useContext(SocketContext);

  /* Refs */
  const messageInputRef = useRef(null);
  const messageEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const hasToasted = useRef(false);
  const userChatDataRef = useRef(userChatData);

  /* Local state */
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(WELCOME_MESSAGES);
  const [replyTo, setReplyTo] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [typingStatus, setTypingStatus] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [leaveMessage, setLeaveMessage] = useState("");
  const [review, setReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewmsg, setReviewmsg] = useState(false);
  const [hide, setHide] = useState(false);
  const [completedChat, setCompletedChat] = useState(false);
  const [loading, setLoading] = useState(false);

  /* Props mapping */
  const roomId = room_Id;
  const astroName = astro_Name;
  const astroImage = astro_Image;
  const time = chattime;
  const userId = user_Id;
  const astro_id = astroid;

  const initialTime = parseInt(time, 10) || 0;
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [amount, setAmount] = useState(0);
  const [lowalert, setLowAlert] = useState(false);

  /* Keep userChatDataRef in sync */
  useEffect(() => {
    userChatDataRef.current = userChatData;
  }, [userChatData]);

  /* ---------- Helpers ---------- */
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const chatOpenPopup = useCallback(() => {
    setLowAlert(true);
  }, []);

  /* ---------- Fetch chat history (with replyTo) ---------- */
  useEffect(() => {
    if (!roomId) return;

    const fetchChatHistory = async () => {
      try {
        const { data } = await axios.get(chathistoryurl, {
          params: { session_id: roomId },
        });

        if (Array.isArray(data)) {
          const formattedHistory = data.map((msg) => {
            let imageUrl = null;
            const sender = (msg.sender || "").toLowerCase();

            if (msg.image) {
              imageUrl = sender === "astrologer" ? `${recieverImgUrl}/${msg.image}` : `${snederImgUrl}/${msg.image}`;
            }

            return {
              msg_id: msg.msg_id,
              message: msg.message,
              time: msg.time,
              image: imageUrl,
              sender: msg.sender,
              replyTo: msg.replyTo || null,
            };
          });

          setMessages([...WELCOME_MESSAGES, ...formattedHistory]);
        } else {
          setMessages(WELCOME_MESSAGES);
        }
      } catch (err) {
        console.error("Failed to fetch chat history:", err);
        setMessages(WELCOME_MESSAGES);
      }
    };

    fetchChatHistory();
  }, [roomId]);

  /* ---------- Socket event handling ---------- */
  useEffect(() => {
    if (!socket) return;

    if (socket.connected) {
      socket.emit("joinChat", {
        username: "customer",
        room_id: roomId,
        joinpersonid: userId,
      });
    }

    const onLeave = (data) => {
      if (data.roomId === roomId) {
        setLeaveMessage("This chat has been Left");
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          router.push("/chat-with-astrologer");
        }, 3000);
      }
    };

    const onComplted = (data) => {
      if (data.roomId === roomId) {
        const sessionId = roomId;
        const expert_id = astro_id;
        const astro_amount = astro_price;
        const is_promotional = parseInt(userChatData?.user_status || 0, 10);

        dispatch(sendRequestChat({ sessionId, astro_amount, expert_id, is_promotional }));
      }
    };

    const onReceive = (data) => {
      setMessages((prev) => [
        ...prev,
        {
          sender: data.sender,
          message: data.message,
          time: data.time,
          image: data.image,
          replyTo: data.replyTo || null,
        },
      ]);
    };

    const onTyping = (data) => {
      // if incoming typing is from astrologer or others, display it
      setTypingStatus(data.typing ? `${data.user_name} is typing...` : "");
    };

    socket.on("leave_chat", onLeave);
    socket.on("complted_chat", onComplted);
    socket.on("receive_message", onReceive);
    socket.on("typing", onTyping);

    return () => {
      socket.off("leave_chat", onLeave);
      socket.off("complted_chat", onComplted);
      socket.off("receive_message", onReceive);
      socket.off("typing", onTyping);
    };
  }, [socket, roomId, userId, astro_id, astro_price, dispatch, router, userChatData]);

  /* ---------- Scroll to bottom on messages ---------- */
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages]);

  /* ---------- Typing indicator & input ---------- */
  const handleMessageChange = (e) => {
    setMessage(e.target.value);

    if (socket) {
      socket.emit("typing", {
        room_id: roomId,
        typing: e.target.value.length > 0,
        user_name: "User",
      });
    }

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      if (socket) {
        socket.emit("typing", { room_id: roomId, typing: false, user_name: "User" });
      }
    }, 2000);
  };

  /* ---------- Reply handler (global) ---------- */
  const handleReply = (msg) => {
    setReplyTo({
      sender: msg.sender,
      message: msg.message,
      image: msg.image || null,
    });

    if (messageInputRef.current) {
      messageInputRef.current.focus();
    }
  };

  /* ---------- Send message (includes replyTo) ---------- */
  const sendMessage = () => {
    if (!message.trim() && !imageFile) return;

    const sender_id = userId;
    const received_id = astro_id;
    const messageToSend = message;
    const replyPayload = replyTo
      ? {
          sender: replyTo.sender,
          message: replyTo.message,
          image: replyTo.image || null,
        }
      : null;

    const sendPayload = (imageBase64 = null) => {
      if (!socket) {
        console.warn("Socket not available. message not sent.");
        return;
      }

      socket.emit("send_message", {
        sender_id,
        room_id: roomId,
        received_id,
        message: messageToSend,
        sender: "user",
        image: imageBase64,
        replyTo: replyPayload,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "user",
          message: messageToSend,
          time: new Date().toLocaleTimeString(),
          image: imageBase64,
          replyTo: replyPayload,
        },
      ]);

      setMessage("");
      setImageFile(null);
      setImagePreview(null);
      setReplyTo(null);
    };

    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => sendPayload(reader.result);
      reader.readAsDataURL(imageFile);
    } else {
      sendPayload();
    }
  };

  /* ---------- Image handling ---------- */
  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const maxAllowedBytes = 1 * 1024 * 1024;
    if (file.size > maxAllowedBytes) {
      alert("Image size must be less than 1MB.");
      return;
    }

    try {
      const options = { maxSizeMB: 1, maxWidthOrHeight: 1080, useWebWorker: true };
      const compressed = await imageCompression(file, options);

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(compressed);

      setImageFile(compressed);
    } catch (err) {
      console.error("Image compression failed:", err);
    }
  };

  /* ---------- Timer and payment flows (kept from original) ---------- */
  useEffect(() => {
    userChatDataRef.current = userChatData;
  }, [userChatData]);

  const startTimer = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          if (socket) {
            socket.emit("complted_chat", { room_id: roomId, astroId: astro_id, userId }, () => {});
          }
          return 0;
        }

        const userStatus = userChatDataRef.current?.user_status;
        if (userStatus === 0) {
          if (prev === 10) chatOpenPopup();
        } else {
          if (prev === 90 || prev === 60) chatOpenPopup();
        }
        return prev - 1;
      });
    }, 1000);
  }, [chatOpenPopup, roomId, astro_id, userId, socket]);

  useEffect(() => {
    startTimer();
    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [startTimer]);

  const lowBalance = () => {
    setLowAlert(false);
    startTimer();
  };

  const stopTime = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const customer_recharge = () => {
    if (socket) socket.emit("customer_recharge", { room_id: roomId }, () => {});
  };

  async function handleCheckout(amountParam) {
    try {
      setLoading(true);
      stopTime();
      setAmount(amountParam);
      customer_recharge();

      const res = await fetch("/api/createOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amountParam }),
      });

      const order = await res.json();
      if (order.error) {
        alert("Error creating order");
        setLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Dhwani Astro LLp",
        description: "Recharge Payment",
        order_id: order.id,
        handler: async function (response) {
          setLoading(true);
          const verifyRes = await fetch("/api/verifypayment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verify = await verifyRes.json();
          if (verify.success) {
            const userIdLocal = user?.id;
            const paymentId = verify.payment_id;
            const totalamount = amountParam;
            const method = verify.paymentmethod;
            dispatch(sendPaymentDetail({ userId: userIdLocal, paymentId, totalamount, method }));
          } else {
            alert("Payment verification failed");
          }
        },
        prefill: { name: "", email: "", contact: "" },
        theme: { color: "#fff49e" },
      };

      setLoading(false);
      /* Open Razorpay */
      if (typeof window !== "undefined" && window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // Fallback: load script then open
        const s = document.createElement("script");
        s.src = "https://checkout.razorpay.com/v1/checkout.js";
        s.onload = () => {
          const rzp = new window.Razorpay(options);
          rzp.open();
        };
        s.onerror = () => {
          alert("Payment SDK failed to load");
        };
        document.body.appendChild(s);
      }
    } catch (err) {
      alert("Error processing payment: " + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  /* ---------- Responses from Redux flows ---------- */
  useEffect(() => {
    if (statusCode === 200) {
      // send temp chat info
      const chat_id = room_Id;
      const astro_id_local = astroid;
      const chat_time = timeLeft || 0;
      const full_chat_time = parseInt(time, 10) * 60 || 0;
      const payment_amount = amount || 0;

      dispatch(sendTempChatRequest({
        chat_id,
        astro_id: astro_id_local,
        chat_time,
        astro_price,
        full_chat_time,
        payment_amount,
      }));

      setLoading(false);
    }
  }, [statusCode, astro_price, room_Id, astroid, amount, dispatch, time, timeLeft]);

  useEffect(() => {
    if (chatCode === 200) {
      setReview(true);
      setHide(true);
      dispatch(chatCode_Reset());
      dispatch(resetStatusCode());
      dispatch(getUserFetch());
      dispatch(resetChatAlertData());
      dispatch(setIdRequest(astroid));
      dispatch(hideChatButton());
      toast.success("Chat End successfully!");
    }
  }, [chatCode, dispatch, router, astroid]);

  useEffect(() => {
    if (success === true) {
      dispatch(resetOpenCode());
      setReview(false);
      dispatch(resetReviewState());
      toast.success("Your FeedBack Has Been Submitted! Thank you!");
    }
  }, [success, dispatch]);

  useEffect(() => {
    if (status_Code === 201 && !hasToasted.current) {
      startTimer();
      setLoading(false);
      setTimeLeft(dueTime);

      if (socket) socket.emit("customer_recharge_complted", { room_id: roomId, due_time: dueTime }, () => {});

      dispatch(resetStatusCode());
      dispatch(StatusCodereset());
      dispatch(resetCode());

      toast.success("Payment Add successfully! Enjoy Chat ");
      hasToasted.current = true;
    }
  }, [status_Code, startTimer, dispatch, dueTime, socket]);

  useEffect(() => {
    if (status_Code !== 201) hasToasted.current = false;
  }, [status_Code]);

  const handleSubmitReview = () => {
    const payload = {
      astro_id: parseInt(astro_id),
      type: "chat",
      review_id: String(roomId),
      star: rating || 0,
      comment: reviewText || "",
      user_name: intakerecord?.name || "",
      astro_name: astroName || "",
    };
    dispatch(createReviewRequest(payload));
  };

  const closereview = () => {
    setReview(false);
    dispatch(resetOpenCode());
    dispatch(resetReviewState());
    toast.success("Chat End successfully!");
    router.push("/chat-with-astrologer");
  };

  /* ---------- JSX ---------- */
  return (
    <div className="flex items-center justify-center h-full w-full">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      <div className="w-full bg-white shadow-lg rounded-lg md:p-4 flex flex-col h-[100%]">
        {/* Header */}
        <div className="flex flex-col">
          <div className="flex justify-between items-center p-2 md:px-4 px-2 bg-[#2f1254] rounded-lg">
            <div className="flex items-center gap-2 md:gap-4">
              <Image src={`/ds-img/${astroImage}`} alt="Logo" className="h-auto md:w-10 w-7" width={50} height={50} />
              <div className="flex flex-col text-sm text-white">
                <span className="md:text-[14px] text-[12px] font-semibold">{astroName}</span>
                <span className="text-yellow-400 text-[10px]">{typingStatus || "Online"}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 time-end">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 font-semibold text-[10px]">Time :</span>
                {hide ? (
                  <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">Stop</span>
                ) : (
                  <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">{formatTime(timeLeft)} Sec</span>
                )}
              </div>

              <button aria-label="End Chat" className="px-3 py-1 text-xs font-semibold text-black bg-yellow-400 border border-red-500 rounded-lg" onClick={() => setShowConfirmModal(true)}>
                End
              </button>
            </div>
          </div>

          {(userChatData?.user_status === 1 || userChatData?.user_status === 2) && (
            <div className="flex items-center text-[#000] justify-between w-full bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-b-lg px-10 py-2">
              <div className="flex flex-col gap">
                <span className="text-[12px] text-red-500 font-semibold">Your balance is running low (under 5 mins). Recharge quickly?</span>
                <span className="text-[11px] text-black font-light"><b>Note:</b> Majority of users recharge with at least 10 minutes.</span>
              </div>
              <div className="flex justify-center gap-3 items-center">
                <CustomButton aria-label="Recharge ₹50" variant="redc" onClick={() => handleCheckout(50)}>₹ 50</CustomButton>
                <CustomButton aria-label="Recharge ₹100" variant="redc" onClick={() => handleCheckout(100)}>₹ 100</CustomButton>
                <CustomButton aria-label="Recharge ₹200" variant="redc" onClick={() => handleCheckout(200)}>₹ 200</CustomButton>
                <CustomButton aria-label="Recharge ₹500" variant="redc" onClick={() => handleCheckout(500)}>₹ 500</CustomButton>
              </div>
            </div>
          )}
        </div>

        {/* Chat Messages */}
        <div className="relative grow">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full bg-center bg-cover opacity-50" style={{ backgroundImage: "url('../bg-dsw.webp')" }} />
          </div>

          <div className="relative p-2 space-y-2 overflow-y-scroll h-[60vh]">
            <div className="flex flex-col gap-2 msgs-boxs">
              {getintake && Object.keys(getintake).length > 0 && (
                <div className="flex flex-col self-end bg-purple-200 rounded-lg px-3 py-2 text-black md:text-xs text-[10px] w-fit gap-1">
                  <div className="flex flex-col gap-1 msgs-det">
                    <span className="flex items-center gap-2"><span>Name :</span><span>{getintake?.name || ""}</span></span>
                    <span className="flex items-center gap-2"><span>Gender :</span><span>{getintake?.gender || ""}</span></span>
                    <span className="flex items-center gap-2"><span>B-time :</span><span>{getintake?.btime || ""}</span></span>
                    <span className="flex items-center gap-2"><span>Place :</span><span>{getintake?.birth_place || ""}</span></span>
                    <span className="flex items-center gap-2"><span>Dob :</span><span>{getintake?.dob || ""}</span></span>
                    <span className="flex items-center gap-2"><span>Occupation :</span><span>{getintake?.occupation || ""}</span></span>
                  </div>
                </div>
              )}

              {[...messages].map((msg, index) => (
                <div
                  key={index}
                  className={`group relative msg-reply flex flex-col w-[60%] max-w-fit ${msg.sender === "user" ? "self-end bg-purple-200" : "self-start bg-yellow-100 ml-10"} rounded-lg px-3 pt-2 text-[#000] md:text-xs text-[10px]`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {msg.replyTo && (
                    <div className="reply-context text-xs text-gray-500 mb-1 flex items-center gap-2">
                      <span>Reply to {msg.replyTo.sender}: </span>
                      {msg.replyTo.image && <img src={msg.replyTo.image} alt="reply-img" className="w-8 h-8 rounded object-cover border mr-1" />}
                      {msg.replyTo.message && <span className="font-semibold">{msg.replyTo.message.length > 30 ? msg.replyTo.message.slice(0, 30) + "..." : msg.replyTo.message}</span>}
                    </div>
                  )}

                  {hoveredIndex === index && index > 0 && (
                    <button onClick={() => handleReply(msg)} className="absolute top-[5px] left-[-20px]">
                      <span className="rep-i-pop relative text-blue-500 border p-2 rounded-lg border-gray-200 shadow text-xs underline self-end">
                        <FaReplyAll />
                        <span className="rep-pop hidden absolute border bg-gray-500 rounded-lg text-white px-2 py-1 bottom-8 left-0">Reply</span>
                      </span>
                    </button>
                  )}

                  <span className="font-light break-all w-fit">{msg.message}</span>

                  {msg.image && (
                    <div className="msgs-det flex flex-col gap-1">
                      <Zoom>
                        <Image src={msg.image} alt="uploaded" width={128} height={128} className="w-32 h-32 rounded-lg object-cover cursor-zoom-in" />
                      </Zoom>
                    </div>
                  )}

                  <div className="time-check flex items-center gap-1 self-end">
                    <span className="text-gray-500 text-[10px]">{msg.time}</span>
                    <span className="text-gray-500 text-[10px]"><i className="fa-solid text-blue-400 fa-check-double" /></span>
                  </div>
                </div>
              ))}

              <div ref={messageEndRef} />
            </div>
          </div>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="image-preview-container absolute bottom-40 left-0">
            <Image width={100} height={100} unoptimized src={imagePreview} alt="Image preview" className="image-preview" />
            <button aria-label="Remove Image Preview" onClick={() => { setImagePreview(null); setImageFile(null); }} className="remove-image-preview">✖</button>
          </div>
        )}

        {/* Message Input */}
        <div className="flex gap-2 p-2 items-center">
          <div className="flex gap-2 items-center flex ps-10 pe-3 w-full">
            <div className="inp-attach border border-gray-300 shadow flex-col rounded-full items-start flex pt-1 ps-6 pe-3 w-full">
              {replyTo && (
                <div className="flex flex-col p-1 bg-blue-100 border-l-4 w-fit border-blue-500 text-sm rounded">
                  <div className="flex justify-between items-center w-fit">
                    <span className="text-gray-800 text-[11px] flex items-center">
                      <strong>
                        Reply to {replyTo.sender}:&nbsp;&nbsp;
                        {replyTo.message && replyTo.message.length > 30 ? replyTo.message.slice(0, 30) + "..." : replyTo.message}
                      </strong>
                      {replyTo.image && (
                        <span className="ml-2">
                          <Zoom>
                            <Image src={replyTo.image} alt="reply-img" className="inline-block object-cover w-8 h-8 rounded-md border border-gray-300 align-middle" width={32} height={32} />
                          </Zoom>
                        </span>
                      )}
                    </span>

                    <button onClick={() => setReplyTo(null)} className="text-red-500 text-xs ml-2">✖</button>
                  </div>
                </div>
              )}

              <textarea
                ref={messageInputRef}
                value={message}
                onChange={handleMessageChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Type your message..."
                className="flex-grow rounded-full text-place px-2 w-full md:py-2 py-1 focus:outline-none bg-white outline-none border-0 resize-none"
                rows={2}
              />
            </div>

            <input type="file" onChange={handleImageChange} accept="image/*" className="hidden" id="image-upload" />
            <label htmlFor="image-upload" className="cursor-pointer"><i className="fa-solid text-purple-400 fa-paperclip" /></label>
          </div>

          <button onClick={sendMessage} className="bg-green-500 text-white px-6 py-2 text-xs rounded-full hover:bg-green-600">
            <i className="fa-regular text-white fa-paper-plane" />
          </button>
        </div>

        {/* Low balance / Confirm / Review overlays */}
        {lowalert && (
          <div className="fixed inset-0 flex items-center justify-center bg-[#00000060] bg-opacity-50">
            <div className="p-6 bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">Your wallet balance is low.</h2>
              <p className="mt-2 text-gray-600">Please recharge your wallet to continue chatting with the astrologer.</p>

              {userChatData?.user_status === 0 ? (
                <div className="flex justify-center gap-3 items-center mt-4">
                  <button aria-label="Acknowledge Low Balance" className="px-4 py-2 text-white bg-green-500 rounded-md" onClick={lowBalance}>Ok</button>
                </div>
              ) : (
                <div className="flex justify-center gap-4 mt-4">
                  <button aria-label="Recharge" className="px-4 py-2 text-white bg-green-500 rounded-md" onClick={lowBalance}>Ok</button>
                </div>
              )}
            </div>
          </div>
        )}

        {showConfirmModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-[#00000060] bg-opacity-50">
            <div className="p-6 bg-white rounded-lg shadow-lg">
              <p className="text-sm text-center text-black">Are you sure you want to end the chat?</p>
              <div className="flex justify-center gap-4 mt-4">
                <button aria-label="Confirm End Chat" className="px-4 py-2 text-white bg-green-500 rounded-md" onClick={() => { socket && socket.emit("complted_chat", { room_id: roomId, astroId: astro_id, userId }); setShowConfirmModal(false); }}>Yes</button>
                <button aria-label="Cancel End Chat" className="px-4 py-2 text-white bg-red-500 rounded-md" onClick={() => setShowConfirmModal(false)}>No</button>
              </div>
            </div>
          </div>
        )}

        {completedChat && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">Chat Completed!</h2>
              <p className="mt-2 text-gray-600">Your session ended. Please recharge your wallet to reconnect, Thank you!</p>
            </div>
          </div>
        )}

        {reviewmsg && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">Chat Review!</h2>
              <p className="mt-2 text-gray-600">Your FeedBack Has Been Submitted! Thank you!</p>
            </div>
          </div>
        )}

        {review && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000a3] backdrop-blur-sm">
            <div className="relative w-full max-w-md p-6 bg-white rounded-lg shadow-lg text-center">
              <button aria-label="Close Review" onClick={closereview} className="absolute top-2 right-2 text-xl font-bold text-gray-500 hover:text-red-500">&times;</button>
              <h2 className="mb-4 text-2xl font-bold text-red-500">{astroName} Review</h2>

              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-2xl cursor-pointer ${star <= rating ? "text-yellow-400" : "text-gray-300"}`} onClick={() => setRating(star)}>★</span>
                ))}
              </div>

              <textarea className="w-full p-2 mb-4 border border-gray-300 rounded-md resize-none" rows={3} placeholder="Write your review here..." value={reviewText} onChange={(e) => setReviewText(e.target.value)} />

              <div className="flex flex-col gap-3 mt-4">
                <button aria-label="Submit Review" onClick={handleSubmitReview} className="px-4 py-2 font-semibold text-white bg-pink-500 rounded hover:bg-pink-500">Submit Review</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <AlertLoading show={chatloading} title="Please waiting..." />
    </div>
  );
};

export default UserChat;
