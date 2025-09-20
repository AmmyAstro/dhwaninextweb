'use client';
import React, { createContext, useContext, useState } from "react";

// Vedic to Western mapping
const vedicToWesternZodiacMap = {
  Mesha: "aries",
  Vrishabha: "taurus",
  Mithuna: "gemini",
  Karka: "cancer",
  Simha: "leo",
  Kanya: "virgo",
  Tula: "libra",
  Vrishchika: "scorpio",
  Dhanu: "sagittarius",
  Makara: "capricorn",
  Kumbha: "aquarius",
  Meena: "pisces",
};

const ZodiacContext = createContext();

export const ZodiacProvider = ({ children }) => {
  const [vedicZodiac, setVedicZodiac] = useState("Mesha"); 
  const westernZodiac = vedicToWesternZodiacMap[vedicZodiac];

  return (
    <ZodiacContext.Provider value={{ zodiac: westernZodiac, setVedicZodiac }}>
      {children}
    </ZodiacContext.Provider>
  );
};

export const useZodiac = () => useContext(ZodiacContext);
