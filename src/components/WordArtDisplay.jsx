import React, { forwardRef } from 'react';

const WordArtDisplay = forwardRef(({ text, transforms, className }, ref) => {
  if (!text || !transforms.length) {
    return (
      <div className="flex items-center justify-center h-32 text-text-secondary">
        <p>Enter some text to see the magic happen!</p>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`${className} flex flex-wrap justify-center items-center gap-1 text-4xl sm:text-5xl lg:text-6xl font-bold select-none`}
      style={{ lineHeight: '1.2' }}
    >
      {text.split('').map((char, index) => {
        if (char === ' ') {
          return <span key={index} className="mx-2">&nbsp;</span>;
        }

        const transform = transforms[index] || {};
        
        return (
          <span
            key={index}
            className="word-art-letter inline-block cursor-pointer"
            style={{
              transform: `rotate(${transform.rotation || 0}deg) scale(${transform.scale || 1})`,
              color: transform.color || '#333',
              fontFamily: transform.fontFamily || 'Inter',
              transformOrigin: 'center',
            }}
          >
            {char}
          </span>
        );
      })}
    </div>
  );
});

WordArtDisplay.displayName = 'WordArtDisplay';

export default WordArtDisplay;