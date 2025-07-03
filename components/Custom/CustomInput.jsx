import React from 'react';

export default function CustomInput({ label, type, error, ...props }) {
  return (
    <div className="mb-1 w-full">
      {label && (
        <label className="block text-black text-sm  mb-1">
          {label}
          {props.required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        {...props}
        className={`w-full text-sm px-4 py-2  border bg-white placeholder:text-sm placeholder:text-gray-300 rounded-full focus:outline-none focus:ring focus:border-purple-400 ${error ? 'border-red-500' : ''
          } ${props.className || ''}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
