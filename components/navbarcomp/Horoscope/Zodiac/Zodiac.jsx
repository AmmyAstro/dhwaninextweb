"use client";
import CustomButton from "@/components/Custom/CustomButton";
import CustomInput from "@/components/Custom/CustomInput";
import React, { useState } from "react";

const Zodiac = () => {
    const [birthDate, setBirthDate] = useState("");
    const [userName, setUserName] = useState("");
    const [result, setResult] = useState(null);

    const zodiacData = [
        { sign: "Aries", emoji: "♈", start: "03-21", end: "04-19", desc: "Bold, confident, full of energy 🔥" },
        { sign: "Taurus", emoji: "♉", start: "04-20", end: "05-20", desc: "Reliable, calm, loves comfort 🌿" },
        { sign: "Gemini", emoji: "♊", start: "05-21", end: "06-20", desc: "Curious, adaptable, talkative 💨" },
        { sign: "Cancer", emoji: "♋", start: "06-21", end: "07-22", desc: "Emotional, loyal, nurturing 🌊" },
        { sign: "Leo", emoji: "♌", start: "07-23", end: "08-22", desc: "Charismatic, creative, leader 🌞" },
        { sign: "Virgo", emoji: "♍", start: "08-23", end: "09-22", desc: "Analytical, practical, perfectionist 🌾" },
        { sign: "Libra", emoji: "♎", start: "09-23", end: "10-22", desc: "Balanced, charming, peacemaker ⚖️" },
        { sign: "Scorpio", emoji: "♏", start: "10-23", end: "11-21", desc: "Intense, mysterious, passionate 🦂" },
        { sign: "Sagittarius", emoji: "♐", start: "11-22", end: "12-21", desc: "Adventurous, honest, optimistic 🏹" },
        { sign: "Capricorn", emoji: "♑", start: "12-22", end: "01-19", desc: "Disciplined, ambitious, patient 🏔️" },
        { sign: "Aquarius", emoji: "♒", start: "01-20", end: "02-18", desc: "Independent, visionary, quirky 💧" },
        { sign: "Pisces", emoji: "♓", start: "02-19", end: "03-20", desc: "Dreamy, artistic, empathetic 🌊" },
    ];

    const rashiData = [
        { sign: "Mesh (Aries)", emoji: "♈", letters: ["A", "L", "E"], desc: "Energetic and bold 🔥" },
        { sign: "Vrishabh (Taurus)", emoji: "♉", letters: ["B", "V", "U"], desc: "Patient and dependable 🌿" },
        { sign: "Mithun (Gemini)", emoji: "♊", letters: ["K", "C", "G"], desc: "Quick and curious 💨" },
        { sign: "Karka (Cancer)", emoji: "♋", letters: ["H", "D"], desc: "Emotional and caring 🌊" },
        { sign: "Simha (Leo)", emoji: "♌", letters: ["M", "T"], desc: "Confident and proud 🌞" },
        { sign: "Kanya (Virgo)", emoji: "♍", letters: ["P", "TH"], desc: "Intelligent and precise 🌾" },
        { sign: "Tula (Libra)", emoji: "♎", letters: ["R", "T"], desc: "Balanced and fair ⚖️" },
        { sign: "Vrishchik (Scorpio)", emoji: "♏", letters: ["N", "Y"], desc: "Intense and passionate 🦂" },
        { sign: "Dhanu (Sagittarius)", emoji: "♐", letters: ["BH", "F", "DH"], desc: "Adventurous and free 🏹" },
        { sign: "Makar (Capricorn)", emoji: "♑", letters: ["KH", "J"], desc: "Ambitious and practical 🏔️" },
        { sign: "Kumbh (Aquarius)", emoji: "♒", letters: ["G", "S", "SH"], desc: "Innovative and thoughtful 💧" },
        { sign: "Meen (Pisces)", emoji: "♓", letters: ["D", "CH", "Z"], desc: "Dreamy and artistic 🌊" },
    ];

    const findZodiac = () => {
        if (!birthDate) {
            alert("Please enter your birth date!");
            return;
        }

        const [year, month, day] = birthDate.split("-");
        const formatted = `${month}-${day}`;

        const zodiac = zodiacData.find(({ start, end }) => {
            if (start < end) {
                return formatted >= start && formatted <= end;
            } else {
                return formatted >= start || formatted <= end; // for Capricorn
            }
        });

        setResult(zodiac);
    };

    const findRashiByName = () => {
        if (!userName) {
            alert("Please enter your name!");
            return;
        }

        const firstLetter = userName.trim().charAt(0).toUpperCase();
        const rashi = rashiData.find(r =>
            r.letters.some(letter => firstLetter.startsWith(letter))
        );

        setResult(
            rashi || { sign: "Unknown", emoji: "❓", desc: "Couldn’t determine your Rashi!" }
        );
    };

    return (
        <div className="unc-zod-sign w-full flex flex-col items-center bg-gradient-to-r from-purple-400 to-purple-600 p-8 rounded-3xl text-white gap-4 mx-auto">
            <h2 className="text-2xl font-semibold">🔮 Uncover Your Zodiac or Rashi</h2>

            <div className="w-[80%]  flex items-center justify-between">
                <div className="flex w-1/2 items-center gap-5">
                    <CustomInput
                        type="date"
                        className="p-2  text-gray-800 outline-none"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)} />
                    <CustomButton
                        onClick={findZodiac}
                        className="bg-purple-800 hover:bg-purple-900 w-60 px-6 text-sm py-2 rounded-full font-semibold transition-all">
                        Find Zodiac Sign
                    </CustomButton>
                </div>

                <div className="flex w-1/3   items-center gap-5">
                    <CustomInput
                        type="text"
                        placeholder="Enter Your Name"
                        className="p-2 text-gray-800 outline-none text-center"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)} />

                    <CustomButton
                        onClick={findRashiByName}
                        className="bg-purple-800 hover:bg-purple-900 text-sm w-60 px-6 py-2 rounded-full font-semibold transition-all" >
                        Find Rashi 
                    </CustomButton>
                </div>
            </div>


            {result && (
                <div className="mt-4 text-center border-gray-300 shadow-xl border bg-white/10 p-4 rounded-2xl">
                    <h3 className="text-xl font-bold">
                        {result.emoji} {result.sign}
                    </h3>
                    <p className="text-sm mt-2">{result.desc}</p>
                </div>
            )}
        </div>
    );
};

export default Zodiac;
