import React from 'react';
const variantClasses = {
  purple: 'bg-purple-500 hover:bg-purple-600 text-white rounded-full px-8 py-2',
  green: 'text-xs justify-end items-end self-end bg-green-600 text-white md:px-4 md:py-2 px-2 py-1 rounded-full',
  red: 'text-xs justify-end items-end self-end bg-red-600 text-white md:px-4 md:py-2 px-2 py-1 rounded-full',
  gcircle: 'bg-green-500 hover:bg-green-600 cursor-pointer text-white px-3 py-3 rounded-full shadow-md transition',
  // Add more variants as needed
  yellow: 'text-xs justify-end items-end self-end bg-yellow-500 text-white md:px-4 md:py-2 px-2 py-1 rounded-full',

};
export default function CustomButton({ type = "button", onClick, className = "", children,variant, }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer shadow ${variantClasses[variant]} ${className}`}>
      {children}
    </button>
  );
} 