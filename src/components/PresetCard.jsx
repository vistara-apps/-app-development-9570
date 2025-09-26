import React from 'react';

const PresetCard = ({ preset, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        p-4 rounded-lg cursor-pointer transition-all duration-200 shadow-card
        ${isSelected 
          ? 'border-2 border-primary bg-blue-50' 
          : 'border border-gray-200 bg-surface hover:border-primary hover:shadow-md'
        }
      `}
    >
      <h3 className="font-semibold text-text-primary mb-2">{preset.name}</h3>
      <p className="text-sm text-text-secondary mb-3">{preset.description}</p>
      <div className="text-sm font-mono bg-gray-100 p-2 rounded text-xs">
        Preview: {preset.name.split('').map((char, idx) => (
          <span
            key={idx}
            style={{
              transform: `rotate(${Math.random() * 20 - 10}deg) scale(${0.9 + Math.random() * 0.2})`,
              color: preset.colors[Math.floor(Math.random() * preset.colors.length)],
              display: 'inline-block',
              margin: '0 1px'
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default PresetCard;