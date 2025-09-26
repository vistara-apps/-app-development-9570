import React from 'react';

const presets = [
  {
    id: 'rainbow',
    name: 'Rainbow Pop',
    description: 'Vibrant rainbow colors',
    colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD']
  },
  {
    id: 'retro',
    name: 'Retro Wave',
    description: ' 80s neon vibes',
    colors: ['#FF6B9D', '#45B7D1', '#96CEB4', '#FFEAA7']
  },
  {
    id: 'elegant',
    name: 'Elegant Gold',
    description: 'Sophisticated metallics',
    colors: ['#D4AF37', '#B8860B', '#DAA520', '#FFD700']
  },
  {
    id: 'modern',
    name: 'Modern Glitch',
    description: 'Bold tech-inspired',
    colors: ['#00F5FF', '#FF1493', '#32CD32', '#FF4500']
  },
  {
    id: 'pastel',
    name: 'Soft Pastel',
    description: 'Gentle and dreamy',
    colors: ['#FFB6C1', '#87CEEB', '#98FB98', '#F0E68C']
  }
];

const PresetCard = ({ preset, isSelected, onClick }) => {
  return (
    <button
      onClick={() => onClick(preset.id)}
      className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
        isSelected
          ? 'border-primary bg-primary/5'
          : 'border-gray-200 hover:border-primary/50 bg-white'
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-text-primary">{preset.name}</h3>
        <div className="flex gap-1">
          {preset.colors.slice(0, 3).map((color, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-text-secondary">{preset.description}</p>
    </button>
  );
};

const PresetSelector = ({ selectedPreset, onPresetChange }) => {
  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <h3 className="text-lg font-semibold mb-4 text-text-primary">Style Presets</h3>
      <div className="space-y-3">
        {presets.map((preset) => (
          <PresetCard
            key={preset.id}
            preset={preset}
            isSelected={selectedPreset === preset.id}
            onClick={onPresetChange}
          />
        ))}
      </div>
    </div>
  );
};

export default PresetSelector;