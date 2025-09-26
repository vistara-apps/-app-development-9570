import React, { useRef, useEffect } from 'react';

const TextPreview = ({ text, preset, customSettings, onRefUpdate }) => {
  const previewRef = useRef(null);

  useEffect(() => {
    if (onRefUpdate) {
      onRefUpdate(previewRef.current);
    }
  }, [onRefUpdate]);

  const getLetterStyle = (index, char) => {
    if (char === ' ') return {};

    const settings = { ...preset, ...customSettings };
    const {
      colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'],
      rotationRange = 15,
      scaleRange = 0.3,
      baseScale = 1
    } = settings;

    // Generate consistent but varied transforms based on character index
    const seed = index * 7 + char.charCodeAt(0);
    const rotation = ((seed % 100) / 100) * rotationRange * 2 - rotationRange;
    const scale = baseScale + ((seed % 50) / 100) * scaleRange - (scaleRange / 2);
    const color = colors[seed % colors.length];

    return {
      transform: `rotate(${rotation}deg) scale(${scale})`,
      color: color,
      transformOrigin: 'center center'
    };
  };

  if (!text) {
    return (
      <div className="h-32 flex items-center justify-center text-text-secondary">
        Enter text to see the preview
      </div>
    );
  }

  return (
    <div
      ref={previewRef}
      className="min-h-32 p-8 bg-surface rounded-lg shadow-card flex items-center justify-center"
      style={{ 
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        minHeight: '200px'
      }}
    >
      <div className="text-4xl md:text-6xl font-bold flex flex-wrap justify-center items-center gap-1">
        {text.split('').map((char, index) => (
          <span
            key={index}
            className="text-warp-letter"
            style={getLetterStyle(index, char)}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TextPreview;