import React from 'react';

const SliderInput = ({ label, value, onChange, min, max, step = 1, unit = '' }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-text-secondary">{label}</label>
        <span className="text-sm text-text-primary">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );
};

const SelectInput = ({ label, value, onChange, options }) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text-secondary">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-text-primary"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const CustomizationPanel = ({ settings, onChange }) => {
  const handleSettingChange = (key, value) => {
    onChange({
      ...settings,
      [key]: value
    });
  };

  const colorRangeOptions = [
    { value: 'full', label: 'Full Spectrum' },
    { value: 'warm', label: 'Warm Colors' },
    { value: 'cool', label: 'Cool Colors' },
    { value: 'monochrome', label: 'Monochrome' }
  ];

  const fontFamilyOptions = [
    { value: 'Inter', label: 'Inter' },
    { value: 'Arial', label: 'Arial' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Times New Roman', label: 'Times New Roman' },
    { value: 'Helvetica', label: 'Helvetica' },
    { value: 'Courier New', label: 'Courier New' }
  ];

  return (
    <div className="space-y-6">
      <SelectInput
        label="Color Range"
        value={settings.colorRange}
        onChange={(value) => handleSettingChange('colorRange', value)}
        options={colorRangeOptions}
      />
      
      <SliderInput
        label="Rotation Range"
        value={settings.rotationRange}
        onChange={(value) => handleSettingChange('rotationRange', value)}
        min={0}
        max={90}
        unit="°"
      />
      
      <SliderInput
        label="Scale Variation"
        value={settings.scaleRange}
        onChange={(value) => handleSettingChange('scaleRange', value)}
        min={0}
        max={1}
        step={0.1}
      />
      
      <SelectInput
        label="Font Family"
        value={settings.fontFamily}
        onChange={(value) => handleSettingChange('fontFamily', value)}
        options={fontFamilyOptions}
      />
    </div>
  );
};

export default CustomizationPanel;