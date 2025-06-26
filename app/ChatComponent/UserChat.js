import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useContext,
} from "react";

import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

import imageCompression from "browser-image-compression";
import SocketContext from "../context/socketContext";
import { AlertLoading } from "../common";
import Script from "next/script";
import { useDispatch, useSelector } from "react-redux";
import {
  sendPaymentDetail,
  resetStatusCode,
} from "../redux/reducer/payment/rechargeSlice";
import { localStorageHelper } from "../../src/helpers/localStorageHelper";
import toast from "react-hot-toast";

const UserChat = ({
  room_Id,
  astro_Name,
  astro_Image,
  chattime,
  user_Id,
  astroid,
}) => {
  const dispatch = useDispatch();
  const { statusCode } = useSelector((state) => state.recharge_payment);
  const socket = useContext(SocketContext);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [leaveMessage, setLeaveMessage] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [typingStatus, setTypingStatus] = useState("");

  const [review, setReview] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewmsg, setReviewmsg] = useState(false);
  const [hide, setHide] = useState(false);

  const [completedChat, setCompletedChat] = useState(false);
  const messageInputRef = useRef(null);

  const messageEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const roomId = room_Id;
  const astroName = astro_Name;
  const astroImage = astro_Image;
  const time = chattime;
  const userId = user_Id;
  const astro_id = astroid;

  const [user, setUserData] = useState("");

  const [loading, setLoading] = useState(false);

  const initialTime = time ? parseFloat(time) * 60 : 0;

  const [timeLeft, setTimeLeft] = useState(initialTime);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  const userData = localStorageHelper.getItem("user_detail");
  useEffect(() => {
    if (userData) {
      setUserData(userData);
    }
  }, []);

  useEffect(() => {
    if (!socket) {
      console.log("socket discount");
      return;
    }

    if (socket.connected) {
      socket.emit("joinChat", {
        username: "customer",
        room_id: roomId,
        joinpersonid: userId,
      });
    } else {
      socket.on("connect", () => {
        console.log("🟢 Connected to socket server");
      });
    }

    socket.on("user_disconnected", async (reason) => {
      try {
        const response = await fetch("/api/chat/completed", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            roomId: roomId,
            astroId: astro_id,
            user_Id: userId,
          }),
        });

        const result = await response.json();

        if (response.ok) {
          setLeaveMessage(
            "The Chat Session Successfully Completed, Thank You!"
          );
          setCompletedChat(true);

          setTimeout(() => {
            setCompletedChat(false);
            window.location.replace("/user/chat-history");
          }, 3000);
        } else {
          console.error("API Error:", result);
        }
      } catch (error) {
        console.error("Error calling API:", error);
      }
    });

    socket.on("leave_chat", (data) => {
      if (data.roomId === roomId) {
        setLeaveMessage("This chat has been Left");
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
          window.location.replace("/");
          //  window.location.replace('/expert/dashboard');
        }, 3000);
      }
    });

    socket.on("complted_chat", async (data) => {
      if (data.roomId === roomId) {
        setLeaveMessage("The Chat Session Successfully Completed, Thank You!");
        setReview(true);
        setHide(true);

        setTimeout(() => {
          setCompletedChat(false);
          window.location.replace("/user/chat-history");
        }, 6000);
      }
    });

    socket.on("receive_message", (data) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: data.sender,
          message: data.message,
          time: data.time,
          image: data.image,
        },
      ]);
    });

    socket.on("typing", (data) => {
      setTypingStatus(data.typing ? `${data.user_name} is typing...` : "");
    });

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => {
      socket.off("receive_message");
      socket.off("leave_chat");
      socket.off("typing");
      socket.off("complted_chat");
      clearInterval(timer);
    };
  }, [roomId]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages]);

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
    socket.emit("typing", {
      room_id: roomId,
      typing: e.target.value.length > 0,
      user_name: "User",
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing", {
        room_id: roomId,
        typing: false,
        user_name: "User",
      });
    }, 2000);
  };
  const handleSubmitReview = async () => {
    try {
      const response = await fetch("/api/compltedchatreview", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          session_id: roomId,
          rating: rating,
          ratingMassage: reviewText,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setReview(false);
        setReviewmsg(true);
        setTimeout(() => {
          setReviewmsg(false);
          window.location.replace("/user/chat-history");
        }, 3000);
      } else {
        console.error("API Error:", result);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    }
  };

  useEffect(() => {
    if (statusCode === 200) {
      setLoading(false);
      toast.success("Payment Add successfully! Enjoy Chat ");
      dispatch(resetStatusCode());
    }
  }, [statusCode]);

  const closereview = () => {
    setReview(false);
    window.location.replace("/user/chat-history");
  };

  const sendMessage = () => {
    if (message.trim() !== "" || imageFile) {
      const sender_id = userId;
      const received_id = astro_id;
      const messageToSend = message;
      let imageToSend = null;

      const sendToAPI = async (imageBase64 = null) => {};

      const handleSend = (imageBase64 = null) => {
        socket.emit("send_message", {
          sender_id,
          room_id: roomId,
          received_id,
          message: messageToSend,
          image: imageBase64,
        });

        // Send via API
        // sendToAPI(imageBase64);

        // Add to local message list
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            sender: "user",
            message: messageToSend,
            time: new Date().toLocaleTimeString(),
            image: imageBase64,
          },
        ]);

        setMessage("");
        setImageFile(null);
        setImagePreview(null);
      };

      if (imageFile) {
        const reader = new FileReader();
        reader.onloadend = () => {
          imageToSend = reader.result;
          handleSend(imageToSend);
        };
        reader.readAsDataURL(imageFile);
      } else {
        handleSend();
      }
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];

    if (!file || !file.type.startsWith("image/")) {
      alert("Please select an image only!");
      return;
    }

    const maxAllowedSizeMB = 1;
    const maxAllowedSizeBytes = maxAllowedSizeMB * 1024 * 1024;

    if (file.size > maxAllowedSizeBytes) {
      alert(
        `Image size exceeds ${maxAllowedSizeMB} MB. Please choose a smaller image.`
      );
      return;
    }

    const options = {
      maxSizeMB: maxAllowedSizeMB,
      maxWidthOrHeight: 1080,
      useWebWorker: true,
    };

    try {
      const resizedImageBlob = await imageCompression(file, options);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        if (messageInputRef.current) {
          messageInputRef.current.focus();
        }
      };
      reader.readAsDataURL(resizedImageBlob);
      setImageFile(resizedImageBlob);
    } catch (error) {
      console.error("Error resizing image:", error);
    }
  };

  const endChat = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmEndChat = (confirm) => {
    if (confirm) {
      socket.emit(
        "complted_chat",
        { room_id: roomId, astroId: astro_id, userId: userId },
        (response) => {
          console.log("Leave chat response:", response);
          if (response.status === "leave") {
            console.log("Chat ended successfully");
          } else {
            alert("Failed to end the chat. Please try again.");
          }
        }
      );
    }

    setShowConfirmModal(false);
  };

  // payment user

  const handleCheckout = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/createOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 100 }),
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

          const res = await fetch("/api/verifypayment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const order = await res.json();

          if (order.success) {
            const userId = user?.id;
            const paymentId = order.payment_id;
            const totalamount = order.paymentamount;
            const method = order.paymentmethod;

            const res = dispatch(
              sendPaymentDetail({ userId, paymentId, totalamount, method })
            );
          } else {
            alert(order);
          }
        },
        prefill: {
          name: "",
          email: "",
          contact: "",
        },
        theme: {
          color: "#fff49e",
        },
      };

      setLoading(false);

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      alert("Error processing payment: " + error.message);
    } finally {
    }
  };

  return (
    <div className="flex items-center justify-center w-full ">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />

      <div className=" w-full bg-white shadow-lg rounded-lg md:p-4 flex flex-col md:h-[80vh] h-[100vh]">
        {/* Header */}
        <div className="flex justify-between items-center p-2 md:px-4 px-2 bg-[#2f1254] rounded-lg">
          <div className="flex items-center gap-2 md:gap-4">
            <img
              src={`/ds-img/${astroImage}`}
              alt="Logo"
              className="h-auto md:w-10 w-7"
            />
            <div className="flex flex-col text-sm text-white">
              <span className="md:text-[14px] text-[12px] font-semibold">
                {astroName}
              </span>
              <span
                className="md:text-[14px] text-[12px] font-semibold"
                onClick={handleCheckout}
              >
                100
              </span>
              <span className="text-yellow-400 text-[10px]">
                {typingStatus || "Online"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 time-end">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 font-semibold text-[10px]">
                Time :
              </span>

              {hide ? (
                <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">
                  Stop
                </span>
              ) : (
                <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">
                  {formatTime(timeLeft)} Sec
                </span>
              )}
            </div>
            <button
              className="px-3 py-1 text-xs font-semibold text-black bg-yellow-400 border border-red-500 rounded-lg"
              onClick={endChat}
            >
              End
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="relative flex-grow">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-full h-full bg-center bg-cover opacity-50"
              style={{ backgroundImage: "url('../../chatimg/bg-dsw.webp')" }}
            ></div>
          </div>

          <div className="relative p-2 space-y-2">
            <div className="flex flex-col gap-2 msgs-boxs">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex flex-col ${
                    msg.sender === "user"
                      ? "self-end bg-purple-200"
                      : "self-start bg-yellow-100"
                  } rounded-lg px-3 py-2 text-[#000] md:text-xs text-[10px] w-fit gap-1`}
                >
                  <div className="flex flex-col gap-1 msgs-det">
                    <span>{msg.message} </span>
                  </div>
                  <div className="flex flex-col gap-1 msgs-det">
                    {msg.image && (
                      <Zoom>
                        <img
                          src={msg.image}
                          alt="uploaded"
                          className="object-cover w-32 h-32 rounded-lg cursor-zoom-in"
                        />
                      </Zoom>
                    )}
                  </div>
                  <div className="flex items-center self-end gap-1 time-check">
                    <span className="text-gray-500 text-[10px]">
                      {msg.time}
                    </span>
                    <span className="text-gray-500 text-[10px]">
                      <i className="text-blue-400 fa-solid fa-check-double"></i>
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>
          </div>
        </div>

        {/* Image Preview */}
        {imagePreview && (
          <div className="image-preview-container">
            <img
              src={imagePreview}
              alt="Image preview"
              className="image-preview"
            />
            <button
              onClick={() => {
                setImagePreview(null);
                setImageFile(null);
              }}
              className="remove-image-preview"
            >
              <i className="fa-solid fa-times"></i>{" "}
              {/* Icon for removing the preview */}
            </button>
          </div>
        )}

        {/* Message Input */}
        <div className="flex gap-2 p-2 border-t">
          <div className="flex items-center w-full gap-2 border rounded-full inp-attach ps-2 pe-3">
            <input
              type="text"
              ref={messageInputRef}
              value={message}
              onChange={handleMessageChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Type your message..."
              className="flex-grow px-2 py-1 text-black bg-white border-0 rounded-full outline-none focus:outline-none focus:ring-0 placeholder:text-gray-400 md:py-2 "
            />
            <input
              type="file"
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
              id="image-upload"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <i className="text-purple-400 fa-solid fa-paperclip"></i>
            </label>
          </div>
          <button
            onClick={sendMessage}
            className="px-6 py-0 text-xs text-white bg-green-500 rounded-full hover:bg-green-600"
          >
            <i className="text-white fa-regular fa-paper-plane"></i>
          </button>
        </div>

        {/* End Chat Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
            <div className="p-6 bg-white rounded-lg shadow-lg">
              <p className="text-sm text-center">
                Are you sure you want to end the chat?
              </p>
              <div className="flex justify-center gap-4 mt-4">
                <button
                  className="px-4 py-2 text-white bg-green-500 rounded-md"
                  onClick={() => handleConfirmEndChat(true)}
                >
                  Yes
                </button>
                <button
                  className="px-4 py-2 text-white bg-red-500 rounded-md"
                  onClick={() => handleConfirmEndChat(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Popup for leave_chat */}
        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">Chat Ended</h2>
              <p className="mt-2 text-gray-600">{leaveMessage}</p>
            </div>
          </div>
        )}

        {completedChat && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">
                Chat Completed!{" "}
              </h2>
              <p className="mt-2 text-gray-600">
                Your session ended. Please recharge your wallet to reconnect,
                Thank you!
              </p>
            </div>
          </div>
        )}

        {reviewmsg && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold text-red-500">
                Chat Review!{" "}
              </h2>
              <p className="mt-2 text-gray-600">
                Your FeedBack Has Been Submitted! Thank you!
              </p>
            </div>
          </div>
        )}

        {review && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="relative w-full max-w-md p-6 text-center bg-white rounded-lg shadow-lg">
              {/* Close Button */}
              <button
                onClick={closereview}
                className="absolute text-xl font-bold text-gray-500 top-2 right-2 hover:text-red-500"
                aria-label="Close"
              >
                &times;
              </button>

              <h2 className="mb-4 text-2xl font-bold text-red-500">
                {astroName} Review
              </h2>

              {/* Star Rating */}
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-2xl cursor-pointer ${
                      star <= rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>

              <textarea
                className="w-full p-2 mb-4 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
                rows="3"
                placeholder="Write your review here..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />

              <div className="flex flex-col gap-3 mt-4">
                <button
                  onClick={handleSubmitReview}
                  className="px-4 py-2 font-semibold text-white bg-green-500 rounded hover:bg-green-600"
                >
                  Submit Review
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <AlertLoading show={loading} title="Please Waiting..." />
    </div>
  );
};

export default UserChat;
