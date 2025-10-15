"use client";

import { useState } from "react";
import { useLanguage } from "../../app/context/LangContext";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "en", label: "English (EN)" },
    { code: "hi", label: "हिंदी (HI)" },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1 bg-[#f5f5a8] cursor-pointer text-sm text-black rounded-md "
      >
        {languages.find((l) => l.code === lang)?.label || "Language"}
      </button>

      {isOpen && (
        <ul className="absolute right-0 mt-1 bg-yellow-500 border rounded-md shadow-lg z-50">
          {languages.map((l) => (
            <li
              key={l.code}
              onClick={() => {
                setLang(l.code);
                setIsOpen(false);
              }}
              className={`px-3 py-2 text-sm cursor-pointer text-black bg-[#f5f5a8] hover:text-black ${
                l.code === lang ? "bg-[#f5d8a8] text-black" : ""
              }`}
            >
              {l.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
