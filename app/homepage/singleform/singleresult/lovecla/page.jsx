"useState";
"use client";
import { useState } from "react";

export default function Lovecal() {
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [yourGender, setYourGender] = useState("male");
  const [partnerGender, setPartnerGender] = useState("female");
  const [lovePercentage, setLovePercentage] = useState(null);

  const calculateLove = () => {
    if (!yourName || !partnerName) {
      alert("Please enter both names!");
      return;
    }
    const randomLove = Math.floor(Math.random() * 100) + 1;
    setLovePercentage(randomLove);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-white p-6">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-center mb-4">❤️ Love Calculator 💕</h1>

  


        <button
          onClick={calculateLove}
          className="w-full p-2 mt-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition"
        >
          Calculate Love ❤️
        </button>

        {lovePercentage !== null && (
          <div className="mt-4 text-center text-xl font-bold text-pink-400">
            💖 Love Match: {lovePercentage}%
          </div>
        )}
      </div>
    </div>
  );
}
