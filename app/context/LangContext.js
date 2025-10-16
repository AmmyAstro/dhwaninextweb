"use client";

import { createContext, useContext, useState, useEffect } from "react";
import en from "../../src/i18n/en.json";
import hi from "../../src/i18n/hi.json";
import kn from "../../src/i18n/kn.json";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");
  const [messages, setMessages] = useState(en);

  // Whenever lang changes, load the correct messages
  useEffect(() => {
    if (lang === "en") setMessages(en);
    if (lang === "hi") setMessages(hi);
    if (lang === "kn") setMessages(kn);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, messages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
