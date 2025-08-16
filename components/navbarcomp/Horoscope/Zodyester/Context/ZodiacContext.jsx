'use client';
import React, { createContext, useContext, useState } from "react";

const ZodiacContext = createContext();

export const ZodiacProvider = ({ children }) => {
  const [zodiac, setZodiac] = useState("Mesha"); // default to Mesha

  return (
    <ZodiacContext.Provider value={{ zodiac, setZodiac }}>
      {children}
    </ZodiacContext.Provider>
  );
};

export const useZodiac = () => useContext(ZodiacContext);
