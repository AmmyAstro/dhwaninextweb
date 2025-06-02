import React from 'react';

export default function CustomInput({ label, error, ...props }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-semibold mb-1">
          {label}
          {props.required && <span className="text-purple-500">*</span>}
        </label>
      )}
      <input
        {...props}
        className={`w-full text-sm px-4 py-1 border placeholder:text-sm rounded focus:outline-none focus:ring focus:border-purple-400 ${error ? 'border-red-500' : ''
          } ${props.className || ''}`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
