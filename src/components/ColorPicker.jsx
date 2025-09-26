import React from 'react';

const ColorPicker = ({ colors, onColorChange, label }) => {
  const handleColorAdd = (newColor) => {
    if (!colors.includes(newColor)) {
      onColorChange([...colors, newColor]);
    }
  };

  const handleColorRemove = (colorToRemove) => {
    onColorChange(colors.filter(color => color !== colorToRemove));
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-text-primary">{label}</label>
      <div className="flex flex-wrap gap-2 mb-3">
        {colors.map((color, index) => (
          <div
            key={index}
            className="relative group"
          >
            <div
              className="w-8 h-8 rounded-md border-2 border-gray-300 cursor-pointer"
              style={{ backgroundColor: color }}
              onClick={() => handleColorRemove(color)}
            />
            <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              ×
            </div>
          </div>
        ))}
      </div>
      <input
        type="color"
        onChange={(e) => handleColorAdd(e.target.value)}
        className="w-16 h-10 rounded-md border border-gray-300 cursor-pointer"
      />
    </div>
  );
};

export default ColorPicker;