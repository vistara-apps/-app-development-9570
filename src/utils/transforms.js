// Color palettes for different presets
const colorPalettes = {
  rainbow: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#F093FB', '#F5A623'],
  retro: ['#FF6B9D', '#45B7D1', '#96CEB4', '#FFEAA7', '#BD10E0', '#B8E986'],
  elegant: ['#D4AF37', '#B8860B', '#DAA520', '#FFD700', '#F4A460', '#DEB887'],
  modern: ['#00F5FF', '#FF1493', '#32CD32', '#FF4500', '#8A2BE2', '#00CED1'],
  pastel: ['#FFB6C1', '#87CEEB', '#98FB98', '#F0E68C', '#DDA0DD', '#F5DEB3']
};

const getRandomColor = (colorRange) => {
  const ranges = {
    full: () => `hsl(${Math.random() * 360}, ${70 + Math.random() * 30}%, ${45 + Math.random() * 25}%)`,
    warm: () => `hsl(${Math.random() * 60}, ${70 + Math.random() * 30}%, ${45 + Math.random() * 25}%)`,
    cool: () => `hsl(${180 + Math.random() * 120}, ${70 + Math.random() * 30}%, ${45 + Math.random() * 25}%)`,
    monochrome: () => `hsl(0, 0%, ${20 + Math.random() * 60}%)`
  };
  
  return ranges[colorRange] ? ranges[colorRange]() : ranges.full();
};

export const generateRandomTransforms = (text, settings) => {
  if (!text) return [];
  
  const { colorRange, rotationRange, scaleRange, fontFamily } = settings;
  
  return text.split('').map((char, index) => {
    if (char === ' ') return null;
    
    const rotation = (Math.random() - 0.5) * 2 * rotationRange;
    const scale = 1 + (Math.random() - 0.5) * 2 * scaleRange;
    const color = getRandomColor(colorRange);
    
    return {
      rotation,
      scale: Math.max(0.5, Math.min(1.5, scale)),
      color,
      fontFamily,
      index
    };
  }).filter(Boolean);
};

export const applyPreset = (transforms, presetId) => {
  if (!transforms.length || !colorPalettes[presetId]) return transforms;
  
  const palette = colorPalettes[presetId];
  
  return transforms.map((transform, index) => ({
    ...transform,
    color: palette[index % palette.length]
  }));
};

export const animateTransforms = (transforms, animationType = 'bounce') => {
  const animations = {
    bounce: (transform, index) => ({
      ...transform,
      animation: `bounce 2s infinite ${index * 0.1}s`
    }),
    wave: (transform, index) => ({
      ...transform,
      animation: `wave 3s infinite ${index * 0.2}s`
    }),
    pulse: (transform, index) => ({
      ...transform,
      animation: `pulse 2s infinite ${index * 0.15}s`
    })
  };
  
  if (!animations[animationType]) return transforms;
  
  return transforms.map(animations[animationType]);
};