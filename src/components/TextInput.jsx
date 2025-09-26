import React from 'react';

const TextInput = ({ value, onChange, placeholder, variant = 'default' }) => {
  const variants = {
    default: 'border-gray-300 focus:border-primary focus:ring-primary',
    error: 'border-red-500 focus:border-red-500 focus:ring-red-500'
  };

  return (
    <div className="w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`
          w-full px-4 py-3 rounded-lg border-2 transition-all duration-200
          bg-surface text-text-primary placeholder-text-secondary
          focus:outline-none focus:ring-2 focus:ring-opacity-50
          ${variants[variant]}
        `}
      />
    </div>
  );
};

export default TextInput;