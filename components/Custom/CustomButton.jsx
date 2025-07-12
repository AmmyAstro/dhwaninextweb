import React from 'react';
const variantClasses = {
  purple: 'bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900 hover:bg-purple-600 text-white rounded-full  py-2',
  green: 'text-xs justify-end items-end self-end bg-green-600 text-white md:px-4 md:py-2 px-2 py-2 rounded-full',
  red: 'neumorphism cursor-pointer flex items-center gap-2 px-4 py-1.5 rounded-full border-1 border-rose-600 text-rose-600 hover:scale-105',
  redo: ' text-xs justify-end items-end self-end bg-red-500 text-white md:px-4 md:py-2 px-2 py-1 rounded-full',
  yellow: ' text-xs justify-end items-end self-end bg-yellow-500 text-white md:px-4 md:py-2 px-2 py-1 rounded-full',
  redc: " cursor-pointer text-[13px] px-3 py-1 font-semibold rounded-lg shadow-lg border-1 border-rose-600 text-rose-600 hover:scale-105 text-sm bg-white",
  gcircle: 'bg-green-500 hover:bg-green-600 cursor-pointer text-white px-3 py-3 rounded-full shadow-md transition',
  btngrad: "bg-gradient-to-r from-[#6a4dbc] to-[#f2994a] shadow-lg px-3 py-1.5 hover:scale-102 rounded-full text-white text-sm "
};
export default function CustomButton({ type = "button", onClick, className = "", children, variant, }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer shadow ${variantClasses[variant]} ${className}`}>
      {children}
    </button>
  );
} 