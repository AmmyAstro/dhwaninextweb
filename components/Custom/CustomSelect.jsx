import React from 'react';

export default function CustomSelect({ name, value, onChange, options, required, error, className = "" }) {
  return (
    <div className="mb-4 w-full">
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full text-sm sm:text-base px-4 py-1 border rounded focus:outline-none focus:ring focus:border-purple-400 ${error ? 'border-red-500' : ''} ${className}`}
      >
        {options.map((opt, idx) => (
          <option
            key={opt}
            value={idx === 0 ? "" : opt}
            disabled={idx === 0}
            hidden={idx === 0}>
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}