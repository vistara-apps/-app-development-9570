import React from 'react';

const TextInput = ({ value, onChange, placeholder = "Enter text..." }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Your Text
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-text-primary placeholder-text-secondary"
        maxLength={50}
      />
      <p className="text-xs text-text-secondary mt-1">
        {value.length}/50 characters
      </p>
    </div>
  );
};

export default TextInput;