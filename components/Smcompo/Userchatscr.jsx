
// "use client";

// import { useState, useEffect, useRef, useContext } from "react";

// import imageCompression from "browser-image-compression";
// import Zoom from "react-medium-image-zoom";
// import "react-medium-image-zoom/dist/styles.css";
// import SocketContext from "@/component/SocketClient";
// import { useRouter, useSearchParams } from "next/navigation";
// import "@/component/chat/astro.css";
// import PopUp from "@/app/common/PopUp";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaUpload } from "react-icons/fa";
// import { BiCheckDouble } from "react-icons/bi";
// import { GiAstrolabe } from "react-icons/gi";
// import { IoIosAttach } from "react-icons/io";


// const Userchatscr = () => {
//   const router = useRouter();

//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([]);

//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const messageEndRef = useRef(null);
//   const [showPopup, setShowPopup] = useState(false);
//   const [leaveMessage, setLeaveMessage] = useState("");
//   const [typingStatus, setTypingStatus] = useState("");
//   const [imageFile, setImageFile] = useState(null);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [chatend, setChatEnd] = useState(false);
//   const typingTimeoutRef = useRef(null);

//   const [token, setToken] = useState("");

//   const socket = useContext(SocketContext);

//   const searchParams = useSearchParams();

//   const userName = searchParams.get("userName");
//   const roomId = searchParams.get("roomId");
//   const chattime = searchParams.get("chattime");
//   const user_Id = searchParams.get("userId");

//   const locationplace = searchParams.get("place");
//   const bdate = searchParams.get("bod");
//   const gender = searchParams.get("gender");
//   const btime = searchParams.get("time");
//   const occupation_user = searchParams.get("occupationuser");





//   useEffect(()=>{

//     const astroId = localStorage.getItem("USER");


//     console.log("astroId", astroId);

//     setToken(astroId);

//   })


//   const userId = user_Id;

//   const astroId = token;

//   const initialTime = chattime ? parseFloat(chattime) * 60 : 0;

//   const [timeLeft, setTimeLeft] = useState(initialTime);

//   const messageInputRef = useRef(null);
//   useEffect(() => {
//     if (!socket) {
//       console.log("��� Socket not connected");
//       return;
//     }
//     if (socket.connected) {
//       socket.emit("joinChat", {
//         username: "astrologer",
//         room_id: roomId,
//         joinpersonid: astroId,
//       });
//     } else {
//       socket.on("connect", () => {
//         socket.disconnect();
//         router.push("/dashboard");
//       });
//     }

//     socket.on("user_disconnected", (reason) => {
//       try {
//         setLeaveMessage("The Chat Session Successfully Completed, Thank You!");
//         setShowPopup(true);

//         setTimeout(() => {
//           setShowPopup(false);
//           router.push("/dashboard");
//         }, 3000);
//       } catch (error) {}
//     });

//     socket.on("complted_chat", async (data) => {
//       if (data.roomId === roomId) {
//         try {
//           setLeaveMessage(
//             "The Chat Session Successfully Completed, Thank You!"
//           );
//           setShowPopup(true);

//           setTimeout(() => {
//             setShowPopup(false);
//             router.push("/dashboard");
//           }, 3000);
//         } catch (error) {}
//       }
//     });

//     socket.on("receive_message", (data) => {
//       console.log("Received message: ", data);
//       setMessages((prevMessages) => [
//         ...prevMessages,
//         {
//           sender: data.sender,
//           message: data.message,
//           time: data.time,
//           image: data.image,
//         },
//       ]);
//     });

//     socket.on("typing", (data) => {
//       console.log("👉 Typing received from server:", data);
//       setTypingStatus(data.typing ? `${data.user_name} is typing...` : "");
//     });

//     const timer = setInterval(() => {
//       setTimeLeft((prevTime) => {
//         if (prevTime > 0) {
//           return prevTime - 1;
//         } else {
//           clearInterval(timer);
//           setChatEnd(true);
//           socket.emit("complted_chat", { room_id: roomId }, (response) => {
//             if (response.success) {
//               console.log("Chat ended successfully on the server.");
//             } else {
//               console.error("Failed to end the chat on the server.");
//             }
//           });
//           // window.location.href = "/expert/dashboard";

//           router.push("/dashboard");

//           return 0;
//         }
//       });
//     }, 1000);

//     return () => {
//       socket.off("receive_message");
//       socket.off("leave_chat");
//       socket.off("typing");
//       socket.off("user_disconnected");

//       clearInterval(timer);
//     };
//   }, [roomId, socket]);

//   useEffect(() => {
//     if (messageEndRef.current) {
//       messageEndRef.current.scrollIntoView({
//         behavior: "smooth",
//         block: "end",
//       });
//     }
//   }, [messages]);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
//       2,
//       "0"
//     )}`;
//   };

//   const handleMessageChange = (e) => {
//     setMessage(e.target.value);

//     socket.emit("typing", {
//       room_id: roomId,
//       typing: e.target.value.length > 0,
//       user_name: "Astrologer",
//     });

//     clearTimeout(typingTimeoutRef.current);

//     typingTimeoutRef.current = setTimeout(() => {
//       socket.emit("typing", {
//         room_id: roomId,
//         typing: false,
//         user_name: "Astrologer",
//       });
//     }, 2000);
//   };

//   const sendMessage = () => {
//     if (message.trim() !== "" || imageFile) {
//       const sender_id = astroId;
//       const received_id = userId;
//       const room_id = roomId;
//       const messageToSend = message;
//       let imageToSend = null;

//       const sendToAPI = async (imageBase64 = null) => {
//         // https://chat.dhwaniastro.co.in/api/
//       };

//       const handleSend = (imageBase64 = null) => {
//         socket.emit("send_message", {
//           sender_id,
//           room_id: room_id,
//           received_id,
//           message: messageToSend,
//           image: imageBase64,
//           sender: "Astrologer",
//         });

//         // Send via API
//         // sendToAPI(imageBase64);

//         // Add to local message list
//         setMessages((prevMessages) => [
//           ...prevMessages,
//           {
//             sender: "Astrologer",
//             message: messageToSend,
//             time: new Date().toLocaleTimeString(),
//             image: imageBase64,
//             sender: "Astrologer",
//           },
//         ]);

//         setMessage("");
//         setImageFile(null);
//         setImagePreview(null);
//       };

//       if (imageFile) {
//         const reader = new FileReader();
//         reader.onloadend = () => {
//           imageToSend = reader.result;
//           handleSend(imageToSend);
//         };
//         reader.readAsDataURL(imageFile);
//       } else {
//         handleSend();
//       }
//     }
//   };

//   const handleImageChange = async (e) => {
//     const file = e.target.files[0];

//     if (!file || !file.type.startsWith("image/")) {
//       alert("Please select an image only!");
//       return;
//     }

//     const maxAllowedSizeMB = 1;
//     const maxAllowedSizeBytes = maxAllowedSizeMB * 1024 * 1024;

//     if (file.size > maxAllowedSizeBytes) {
//       alert(
//         `Image size exceeds ${maxAllowedSizeMB} MB. Please choose a smaller image.`
//       );
//       return;
//     }

//     const options = {
//       maxSizeMB: 1, // Max size in MB (WhatsApp-like)
//       maxWidthOrHeight: 1080, // Resize if larger
//       useWebWorker: true,
//     };

//     try {
//       const resizedImageBlob = await imageCompression(file, options);

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setImagePreview(reader.result);
//         if (messageInputRef.current) {
//           messageInputRef.current.focus();
//         }
//       };
//       reader.readAsDataURL(resizedImageBlob);
//       setImageFile(resizedImageBlob);
//     } catch (error) {
//       console.error("Error resizing image:", error);
//     }
//   };

//   const endChat = () => {
//     setShowConfirmModal(true);
//   };

//   const handleConfirmEndChat = (confirm) => {
//     if (confirm) {
//       console.log("Ending chat...", roomId);

//       socket.emit("complted_chat", { room_id: roomId }, (response) => {
//         console.log("End chat response:", response);

//         if (response.success) {
//           alert("Chat ended successfully.");
//         } else {
//           alert("Failed to end the chat. Please try again.");
//         }
//       });
//     }

//     setShowConfirmModal(false);
//   };

//   const handleOpenKundali = () => {
//     const chatId = roomId;
//     const url = `http://localhost:8000/chat-room/generate-kundalinew/${chatId}`;
//    window.open(url, "_blank");
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <div className="md:w-3/5 w-full bg-white shadow-lg rounded-lg md:p-4 flex flex-col md:h-[90vh] h-[100vh]">
//         <div className="flex justify-between items-center p-2 md:px-4 px-2 bg-[#2f1254] rounded-lg">
//           <div className="flex items-center gap-2 md:gap-4">
//             <img
//               src="/chatimg/bg.png"
//               alt="Logo"
//               className="h-auto md:w-10 w-7"
//             />
//             <div className="flex flex-col text-sm text-white">
//               <span className="md:text-[14px] text-[12px] font-semibold">
//                 {userName}
//               </span>
//               <span className="text-yellow-400 text-[10px]">
//                 {typingStatus || "Online"}
//               </span>
//             </div>
//           </div>
//           <div className="flex items-center gap-3 time-end">
//             <div className="flex items-center gap-2">
//               <span className="text-yellow-400 font-semibold text-[10px]">
//                 Time :
//               </span>
//               <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">
//                 {formatTime(timeLeft)} Sec
//               </span>
//             </div>
//             <button
//               className="px-3 py-1 text-xs font-semibold text-black bg-yellow-400 border border-red-500 rounded-lg"
//               onClick={endChat}
//             >
//               End
//             </button>
//           </div>
//         </div>

//         <div className="relative flex-grow">
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div
//               className="w-full h-full bg-center bg-cover opacity-50"
//               style={{ backgroundImage: "url('/chatimg/bg-dsw.webp')" }}
//             ></div>
//           </div>

//           <div className="relative p-4 space-y-2">
//             <div className="flex flex-col gap-2 msgs-boxs">
//               <div className="flex flex-col self-end bg-purple-200 rounded-lg px-3 py-2 text-black md:text-xs text-[10px] w-fit gap-1">
//                 <div className="flex flex-col gap-1 msgs-det">
//                   <span className="flex items-center gap-2">
//                     <span>Name :</span>
//                     <span>{userName}</span>
//                   </span>
//                   <span className="flex items-center gap-2">
//                     <span>Gender :</span>
//                     <span>{gender}</span>
//                   </span>
//                   <span className="flex items-center gap-2">
//                     <span>DOB :</span>
//                     <span>{bdate}</span>
//                   </span>
//                   <span className="flex items-center gap-2">
//                     <span>TOB :</span>
//                     <span>{btime}</span>
//                   </span>
//                   <span className="flex items-center gap-2">
//                     <span>Place :</span>
//                     <span>{locationplace}</span>
//                   </span>

//                   <span className="flex items-center gap-2">
//                     <span>Occupation :</span>
//                     <span>{occupation_user}</span>
//                   </span>



//                 </div>

//               </div>

//               {messages.map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`flex flex-col ${
//                     msg.sender === "Astrologer"
//                       ? "self-end bg-purple-200"
//                       : "self-start bg-yellow-100"
//                   } rounded-lg px-3 py-2 text-[#000] md:text-xs text-[10px] w-fit gap-1`}
//                 >
//                   <div className="flex flex-col gap-1 msgs-det">
//                     <span>{msg.message} </span>
//                   </div>

//                   <div className="flex flex-col gap-1 msgs-det">
//                     {msg.image && (
//                       <Zoom>
//                         <img
//                           src={msg.image}
//                           alt="uploaded"
//                           className="object-cover w-32 h-32 rounded-lg cursor-zoom-in"
//                         />
//                       </Zoom>
//                     )}
//                   </div>
//                   <div className="flex items-center self-end gap-1 time-check">
//                     <span className="text-gray-500 text-[10px]">
//                       {msg.time}
//                     </span>
//                     <span className="text-gray-500 text-[10px]">
//                       {/* <i className="text-blue-400 fa-solid fa-check-double"></i> */}
//                       <BiCheckDouble size={16} style={{ color: "#32CD32" }}  />
//                     </span>
//                   </div>
//                 </div>
//               ))}
//               <div ref={messageEndRef} />
//             </div>
//           </div>
//         </div>

//         {imagePreview && (
//           <div className="image-preview-container">
//             <img
//               src={imagePreview}
//               alt="Image preview"
//               className="image-preview"
//             />
//             <button
//               onClick={() => {
//                 setImagePreview(null);
//                 setImageFile(null);
//               }}
//               className="remove-image-preview"
//             >
//               <i className="fa-solid fa-times"></i>{" "}
//               {/* Icon for removing the preview */}
//             </button>
//           </div>
//         )}

//         <div className="flex gap-2 p-2 border-t">
//           <div className="flex items-center w-full gap-2 border rounded-full inp-attach ps-2 pe-3">
//             <input
//               type="text"
//               ref={messageInputRef}
//               value={message}
//               onChange={handleMessageChange}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter") {
//                   e.preventDefault();
//                   sendMessage();
//                 }
//               }}
//               placeholder="Type your message..."
//               className="flex-grow px-2 py-1 bg-white border-0 outline-none md:py-2 focus:outline-none"
//             />

//             <input
//               type="file"
//               onChange={handleImageChange}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter") {
//                   e.preventDefault();
//                   sendMessage();
//                 }
//               }}
//               accept="image/*"
//               className="hidden"
//               id="image-upload"
//             />

//             <label htmlFor="image-upload" className="cursor-pointer">
//               <i className="text-purple-400 fa-solid fa-paperclip"></i>
//               {/* <GiAstrolabe size={23} style={{ color: "#2f1254" }}  onClick={handleOpenKundali} target="_blank"/> */}

//               <img
//                           src="/kundli.png"
//                           alt="uploaded"
//                           className="object-cover w-8 h-8 rounded-lg cursor-zoom-in"
//                           onClick={handleOpenKundali}
//                         />


//             </label>
//             <label htmlFor="image-upload" className="cursor-pointer">
//               <i className="text-purple-400 fa-solid fa-paperclip"></i>
//               <IoIosAttach size={23} style={{ color: "#2f1254" }} />

//             </label>
//             {/* <button className="get-kundali" onClick={handleOpenKundali}>
//               Get Kundali
//             </button> */}
//           </div>
//           <button
//             onClick={sendMessage}
//             className="px-6 py-0 text-xs text-white bg-pink-500 rounded-full bold-full"
//           >
//             Send
//           </button>
//         </div>

//         {/* Confirmation Modal */}

//         <>
//           <AnimatePresence>
//             {showConfirmModal && (
//               <>
//                 {/* Overlay */}
//                 <motion.div
//                   className="fixed inset-0 z-40 bg-black bg-opacity-50"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                 />

//                 {/* Modal box */}

//                 <motion.div
//                   className="fixed z-50 w-full max-w-sm p-6 transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-lg top-1/2 left-1/2 rounded-xl"
//                   initial={{ scale: 0.9, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   exit={{ scale: 0.9, opacity: 0 }}
//                 >
//                   <h2 className="mx-auto mb-3 font-bold">
//                     Are you sure you want to end the chat?
//                   </h2>

//                   <div className="flex justify-end gap-3">
//                     <button
//                       onClick={() => handleConfirmEndChat(false)}
//                       className="px-4 py-2 text-red-700 bg-red-100 rounded hover:bg-red-200"
//                     >
//                       No
//                     </button>
//                     <button
//                       onClick={() => handleConfirmEndChat(true)}
//                       className="px-4 py-2 text-white bg-red-500 rounded hover:bg-red-500"
//                     >
//                       Yes
//                     </button>
//                   </div>
//                 </motion.div>
//               </>
//             )}
//           </AnimatePresence>
//         </>

//         {showPopup && <PopUp title={leaveMessage} buttontype={0} />}

//         {chatend && (
//           <PopUp
//             title="Chat Completed!"
//             subtitle="The session ended due to low user balance. Thank you!"
//             buttontype={0}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default Userchatscr;
// ​​​



// 'use client';

// import { useEffect, useRef } from 'react';
// import Image from 'next/image';
// // import './chat.css'; 

// export default function Userchatscr() {
//   const chatContainerRef = useRef(null);

//   useEffect(() => {
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
//     }
//   }, []);

//   return (
//     <div className="flex w-full justify-center items-center min-h-screen bg-gray-100">
//       <div className="md:w-3/5 w-full bg-white shadow-lg rounded-lg md:p-4 p-2 flex flex-col md:h-[90vh] h-[100vh] pt-5">
//         {/* Header */}
//         <div className="flex justify-between items-center p-2 md:px-4 px-2 bg-[#2f1254] rounded-lg">
//           <div className="flex items-center md:gap-4 gap-2">
//             <Image src="/chatimg/bg.png" alt="Logo" width={40} height={40} className="md:w-10 w-7 h-auto" />
//             <div className="flex flex-col text-white text-sm">
//               <span className="md:text-[14px] text-[12px] font-semibold">Astrologer Name</span>
//               <span className="text-yellow-400 text-[10px]">Typing Status...</span>
//             </div>
//           </div>
//           <div className="time-end flex items-center gap-3">
//             <div className="flex items-center gap-2">
//               <span className="text-yellow-400 font-semibold text-[10px]">Balance :</span>
//               <span className="border border-yellow-400 text-yellow-400 rounded-md px-2 py-1 text-[10px]">Time</span>
//             </div>
//             <button className="bg-yellow-400 text-black border border-red-500 px-3 py-1 rounded-lg text-xs font-semibold">
//               End
//             </button>
//           </div>
//         </div>

//         {/* Chat Container */}
//         <div
//           ref={chatContainerRef}
//           className="flex-grow relative overflow-y-auto p-4 space-y-2 scrollbar-hide"
//         >
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div
//               className="w-full h-full bg-cover bg-center opacity-50"
//               style={{ backgroundImage: "url('/chatimg/bg-dsw.webp')" }}
//             ></div>
//           </div>

//           {/* Messages */}
//           <div className="relative p-4 space-y-2 z-10">
//             <div className="msgs-boxs flex flex-col gap-2">
//               {[...Array(10)].map((_, i) => (
//                 <div key={i} className="flex flex-col self-start bg-yellow-100 rounded-lg px-3 py-2 text-black text-xs w-fit gap-0">
//                   <span>Welcome to Dhwani Astro</span>
//                   <div className="time-check flex items-center gap-1 self-end">
//                     <span className="text-gray-500 text-[10px]">12:30 AM</span>
//                   </div>
//                 </div>
//               ))}

//               <div className="flex flex-col self-start bg-yellow-100 rounded-lg px-3 py-2 text-black text-xs w-fit gap-0">
//                 <span>Astrologer will join in 10 secs.</span>
//                 <div className="time-check flex items-center gap-1 self-end">
//                   <span className="text-gray-500 text-[10px]">12:30 AM</span>
//                 </div>
//               </div>

//               <div className="flex flex-col self-end bg-purple-200 rounded-lg px-3 py-2 text-black text-xs w-fit gap-1">
//                 <span className="flex items-center gap-2"> <span>Name :</span> <span>Happy</span></span>
//                 <span className="flex items-center gap-2"> <span>Gender :</span> <span>Male</span></span>
//                 <span className="flex items-center gap-2"> <span>DOB :</span> <span>12-03-1990</span></span>
//                 <span className="flex items-center gap-2"> <span>TOB :</span> <span>11:12:50 AM</span></span>
//                 <span className="flex items-center gap-2"> <span>Place :</span> <span>Jhajjar, Haryana, India</span></span>
//                 <div className="time-check flex items-center gap-1 self-end">
//                   <span className="text-gray-500 text-[10px]">12:30 AM</span>
//                   <i className="fa-solid fa-check-double text-blue-400 text-[10px]"></i>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Message Input */}
//         <div className="flex gap-2 p-2 border-t">
//           <div className="inp-attach border rounded-full gap-2 items-center flex px-5 w-full">
//             <input
//               type="text"
//               placeholder="Type your message..."
//               className="flex-grow px-2 py-1 md:py-2 focus:outline-none"
//             />
//             <div className="right-items flex items-center gap-5">
//               <Image src="/chatimg/kundli.webp" width={20} height={20} alt="kundli" className="w-4 h-4 md:w-7 md:h-7" />
//               <i className="fa-solid fa-paperclip text-purple-400"></i>
//             </div>
//           </div>
//           <button className="bg-green-500 text-white px-6 py-0 text-xs rounded-full hover:bg-green-600">
//             <i className="fa-regular fa-paper-plane text-white"></i>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';
import Image from "next/image";
import { MdDoneAll, MdAttachment } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import { useState } from "react";
import CustomButton from "../Custom/CustomButton";

export default function Userchatscr() {
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const roomid = "demo-room-id";
    const astroid = "demo-astro-id";

    const handleSend = async () => {
        if (!message.trim()) return;

        try {
            setIsLoading(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            console.log("Sending message to:", { roomid, astroid, message });
            setMessage("");
            setError(null);
        } catch (e) {
            console.error("Failed to send message:", e);
            setError("Failed to send message");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="md:w-3/5 w-full top-0 bg-white shadow-lg rounded-lg md:p-4 p-2 flex flex-col md:h-[81vh] h-[100vh] pt-5 mx-auto">
            {/* Header */}
            <div className="flex flex-col">
                <div className="flex justify-between items-center p-2 md:px-4 px-2 bg-[#2f1254] rounded-t-lg">
                    <div className="flex items-center md:gap-4 gap-2">
                        <Image src="/chatimg/bg.png" alt="Logo" width={40} height={40} className="md:w-10 w-7 h-auto rounded-full" />
                        <div className="flex flex-col text-white text-sm">
                            <span className="md:text-[14px] text-[12px] font-semibold">Astrologer Name</span>
                            <span className="text-yellow-400 text-[10px]">Typing Status...</span>
                        </div>
                    </div>
                    <div className="time-end flex items-center gap-3">
                        <div className="flex items-center gap-2">
                            <span className="text-yellow-400 font-semibold text-[10px]">Balance :</span>
                            <span className="border  text-yellow-400  ouline-none shadow-lg rounded-full px-2 py-1 text-[10px]">Time</span>
                        </div>
                        <button className="bg-yellow-400 text-black border-2 border-yellow-400 ouline-none shadow-lg  px-4 py-1 rounded-full text-xs font-semibold">
                            End
                        </button>
                    </div>
                </div>
                <div className="flex items-cenyer text-[#000] justify-between w-full bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-b-lg px-10 py-2">
                    <div className="flex flex-col gap">
                        <span className="text-[12px] text-red-500 font-semibold ">Your balance is running low (under 5 mins). Recharge quickly?</span>
                        <span className="text-[11px] text-black font-light "><b>Note:</b> Majority of users recharge with at least 10 minutes.</span>

                    </div>
                    <div className="flex items-cener justify-center gap-3">
                        <CustomButton variant={"redc"}>₹ 50</CustomButton>
                        <CustomButton variant={"redc"}>₹ 100</CustomButton>
                        <CustomButton variant={"redc"} className="">₹ 200</CustomButton>
                        <CustomButton variant={"redc"} className=" ">₹ 500</CustomButton>

                    </div>
                </div>
            </div>

            {/* Chat Body */}
            <div className="flex-grow relative overflow-y-auto">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div
                        className="w-full h-full bg-cover bg-center opacity-50"
                        style={{ backgroundImage: "url('/chatimg/bg-dsw.webp')" }}
                    ></div>
                </div>
                <div className="relative p-4 space-y-2">
                    <div className="msgs-boxs flex flex-col gap-2">
                        {/* User Message */}
                        <div className="flex flex-col self-end bg-purple-200 rounded-lg px-3 py-2 text-[#000] md:text-xs text-[10px] w-fit gap-1">
                            <div className="msgs-det flex flex-col gap-1">
                                <span className="flex items-center gap-2">
                                    <span>Name : </span> <span>Happy</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span>Gender : </span> <span>Male</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span>DOB : </span> <span>12-03-1990</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span>TOB : </span> <span>11:12:50 AM</span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <span>Place : </span> <span>Jhajjar, Haryana, India</span>
                                </span>
                            </div>
                            <div className="time-check flex items-center gap-1 self-end">
                                <span className="text-gray-500 text-[10px]">12:30 AM</span>
                                <MdDoneAll className="text-blue-400" size={14} />
                            </div>
                        </div>

                        {/* Astrologer Messages */}
                        <div className="astro-msgs-left flex flex-col gap-2">
                            {["Welcome to Dhwani Astro", "Astrologer will join in 10 secs.", "Please share your questions in the meanwhile."].map((msg, idx) => (
                                <div key={idx} className="flex flex-col self-start bg-yellow-100 rounded-lg px-3 py-2 text-[#000] md:text-xs text-[10px] w-fit gap-0">
                                    <div className="msgs-det flex flex-col gap-1">
                                        <span>{msg}</span>
                                    </div>
                                    <div className="time-check flex items-center gap-1 self-end">
                                        <span className="text-gray-500 text-[10px]">12:30 AM</span>
                                    </div>
                                    <div className="msgs-det flex flex-col gap-1">
                                        <span>{msg}</span>
                                    </div>
                                    <div className="time-check flex items-center gap-1 self-end">
                                        <span className="text-gray-500 text-[10px]">12:30 AM</span>
                                    </div>
                                    <div className="msgs-det flex flex-col gap-1">
                                        <span>{msg}</span>
                                    </div>
                                    <div className="time-check flex items-center gap-1 self-end">
                                        <span className="text-gray-500 text-[10px]">12:30 AM</span>
                                    </div>
                                    <div className="msgs-det flex flex-col gap-1">
                                        <span>{msg}</span>
                                    </div>
                                    <div className="time-check flex items-center gap-1 self-end">
                                        <span className="text-gray-500 text-[10px]">12:30 AM</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Message Input */}
            <div className="flex gap-2 p-2 border-t">
                <div className="inp-attach border rounded-full gap-2 items-center flex px-5 w-full">
                    <input
                        type="text"
                        placeholder="Type your message..."
                        className="flex-grow px-2 md:py-2 py-1 focus:outline-none border-none "
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleSend()}
                        disabled={isLoading}
                    />
                    <div className="right-items flex items-center gap-5">
                        <Image src="/chatimg/kundli.webp" width={20} height={20} className="w-4 h-4 md:w-7 md:h-7" alt="" />
                        <MdAttachment className="rotate-140 text-purple-300" size={22} />
                    </div>
                </div>
                <button
                    className="bg-green-500 text-white px-6 py-0 text-xs rounded-full hover:bg-green-600"
                    onClick={handleSend}
                    disabled={isLoading}
                >
                    <FiSend className="text-white" size={18} />
                </button>
            </div>

            {/* Error Message */}
            {error && <div className="text-red-500 text-xs p-2">{error}</div>}
        </div>
    );
}
