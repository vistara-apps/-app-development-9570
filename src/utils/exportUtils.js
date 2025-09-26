import html2canvas from 'html2canvas';

export const exportAsImage = async (element, filename = 'wordwarp-export.png') => {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: null,
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true
    });

    // Create download link
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();

    return true;
  } catch (error) {
    console.error('Export failed:', error);
    throw new Error('Failed to export image');
  }
};

export const exportAsGif = async (element, filename = 'wordwarp-export.gif') => {
  try {
    // For GIF export, we'll create multiple frames with slight variations
    const frames = [];
    const frameCount = 10;
    
    for (let i = 0; i < frameCount; i++) {
      // Slightly modify the transforms for animation
      const letters = element.querySelectorAll('.text-warp-letter');
      letters.forEach((letter, index) => {
        const currentTransform = letter.style.transform;
        const animationOffset = Math.sin((i / frameCount) * Math.PI * 2) * 2;
        letter.style.transform = currentTransform + ` translateY(${animationOffset}px)`;
      });

      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 1.5,
        useCORS: true,
        allowTaint: true
      });

      frames.push(canvas);
    }

    // Reset transforms
    const letters = element.querySelectorAll('.text-warp-letter');
    letters.forEach((letter) => {
      letter.style.transform = letter.style.transform.replace(/translateY\([^)]*\)/g, '');
    });

    // For now, just export the first frame as PNG
    // In a real implementation, you'd use a GIF library like gif.js
    const link = document.createElement('a');
    link.download = filename.replace('.gif', '.png');
    link.href = frames[0].toDataURL('image/png');
    link.click();

    return true;
  } catch (error) {
    console.error('GIF export failed:', error);
    throw new Error('Failed to export GIF');
  }
};

export const generateCodeSnippet = (text, preset, customSettings) => {
  const settings = { ...preset, ...customSettings };
  const {
    colors = ['#ff6b6b', '#4ecdc4', '#45b7d1'],
    rotationRange = 15,
    scaleRange = 0.3,
    baseScale = 1
  } = settings;

  const html = `<div class="wordwarp-container">
  ${text.split('').map((char, index) => 
    `<span class="wordwarp-letter" data-index="${index}">${char === ' ' ? '&nbsp;' : char}</span>`
  ).join('')}
</div>`;

  const css = `.wordwarp-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px;
  font-size: 4rem;
  font-weight: bold;
  font-family: system-ui, sans-serif;
}

.wordwarp-letter {
  display: inline-block;
  transition: all 0.3s cubic-bezier(0.215, 0.610, 0.355, 1.000);
  transform-origin: center center;
}

${text.split('').map((char, index) => {
  if (char === ' ') return '';
  
  const seed = index * 7 + char.charCodeAt(0);
  const rotation = ((seed % 100) / 100) * rotationRange * 2 - rotationRange;
  const scale = baseScale + ((seed % 50) / 100) * scaleRange - (scaleRange / 2);
  const color = colors[seed % colors.length];
  
  return `.wordwarp-letter[data-index="${index}"] {
  transform: rotate(${rotation.toFixed(1)}deg) scale(${scale.toFixed(2)});
  color: ${color};
}`;
}).filter(Boolean).join('\n\n')}

.wordwarp-letter:hover {
  transform: scale(1.1) !important;
}`;

  return { html, css };
};