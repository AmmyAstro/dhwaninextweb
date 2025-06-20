import { useState } from "react";
import { FaCheck, FaTimes, FaUser } from "react-icons/fa";

const ChatRequestCard = () => {
  const [status, setStatus] = useState("pending");
  
  const handleAccept = () => {
    setStatus("accepted");
  };

  const handleReject = () => {
    setStatus("rejected");
  };

  const dummyData = {
    name: "Jyotish Neha",
    subtitle: "Chat",
    WaitingTime: "1 min",
    message: "  Thank you! Kindly wait for the astrologer to accept the chat request.",
    avatar: "http://localhost:3000/ds-img/parth.svg"
  };

  return (
    <div className="flex items-center justify-center p-4 min-h-96">
      <div className="w-full max-w-[400px] bg-white rounded-xl shadow-lg p-6 space-y-6 transform transition-all duration-300 hover:shadow-xl">
        <div className="flex items-start space-x-4">
          <div className="relative">
            {dummyData.avatar ? (
              <img
                src={dummyData.avatar}
                alt={dummyData.name}
                className="object-cover w-16 h-16 rounded-full"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "";
                }}
              />
            ) : (
              <div className="flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full">
                <FaUser className="w-8 h-8 text-gray-400" />
              </div>
            )}
            <div className="absolute w-4 h-4 bg-green-500 border-2 border-white rounded-full -bottom-1 -right-1"></div>
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800">{dummyData.name}</h3>
            <p className="text-sm text-gray-500">Type: {dummyData.subtitle}</p>
            <p className="mt-1 text-xs text-gray-400">Wait Time: {dummyData.WaitingTime}</p>
          </div>
        </div>

        <p className="text-sm text-gray-600">{dummyData.message}</p>

        {status === "pending" && (
          <div className="flex space-x-3">
            <button
              onClick={handleAccept}
              aria-label="Accept chat request"
              className="flex items-center justify-center flex-1 px-4 py-2 space-x-2 font-medium text-white transition-all duration-200 transform bg-yellow-500 rounded-lg hover:bg-yellow-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
            >
              <FaCheck className="w-4 h-4" />
              <span>Accept</span>
            </button>
            
            <button
              onClick={handleReject}
              aria-label="Reject chat request"
              className="flex items-center justify-center flex-1 px-4 py-2 space-x-2 font-medium text-white transition-all duration-200 bg-red-400 rounded-lg hover:bg-gray-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-50"
            >
              <FaTimes className="w-4 h-4" />
              <span>Decline</span>
            </button>
          </div>
        )}

        {status === "accepted" && (
          <div className="px-4 py-2 text-center text-green-600 bg-green-100 rounded-lg">
            Chat request accepted
          </div>
        )}

        {status === "rejected" && (
          <div className="px-4 py-2 text-center text-gray-600 bg-gray-100 rounded-lg">
            Chat request declined
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatRequestCard;