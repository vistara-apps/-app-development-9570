import React, { useState, useRef } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Download, Code, Palette, RefreshCw } from 'lucide-react';
import TextInput from './components/TextInput';
import WordArtDisplay from './components/WordArtDisplay';
import PresetSelector from './components/PresetSelector';
import ExportOptions from './components/ExportOptions';
import CodeBlock from './components/CodeBlock';
import CustomizationPanel from './components/CustomizationPanel';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateRandomTransforms, applyPreset } from './utils/transforms';
import { exportAsImage } from './utils/export';

function App() {
  const [inputText, setInputText] = useState('WordWarp');
  const [transforms, setTransforms] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState('rainbow');
  const [showCode, setShowCode] = useState(false);
  const [showCustomization, setShowCustomization] = useState(false);
  const [customSettings, setCustomSettings] = useState({
    colorRange: 'full',
    rotationRange: 30,
    scaleRange: 0.3,
    fontFamily: 'Inter'
  });
  const [paid, setPaid] = useState(false);
  
  const wordArtRef = useRef(null);
  const { createSession } = usePaymentContext();

  const handleTextChange = (text) => {
    setInputText(text);
    generateNewTransforms(text);
  };

  const generateNewTransforms = (text = inputText) => {
    const newTransforms = generateRandomTransforms(text, customSettings);
    const styledTransforms = applyPreset(newTransforms, selectedPreset);
    setTransforms(styledTransforms);
  };

  const handlePresetChange = (preset) => {
    setSelectedPreset(preset);
    const styledTransforms = applyPreset(transforms, preset);
    setTransforms(styledTransforms);
  };

  const handleCustomSettingsChange = (newSettings) => {
    setCustomSettings(newSettings);
    generateNewTransforms();
  };

  const handleExport = async (type) => {
    try {
      if (!paid) {
        await createSession();
        setPaid(true);
      }
      
      if (wordArtRef.current) {
        await exportAsImage(wordArtRef.current, `wordwarp-${Date.now()}`, type);
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
  };

  const generateCSSCode = () => {
    if (!transforms.length) return '';
    
    const cssRules = transforms.map((transform, index) => 
      `.letter-${index} {
  transform: rotate(${transform.rotation}deg) scale(${transform.scale});
  color: ${transform.color};
  font-family: ${customSettings.fontFamily}, sans-serif;
}`
    ).join('\n\n');

    return `.word-art-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
  font-size: 4rem;
  font-weight: bold;
}

.word-art-letter {
  display: inline-block;
  transition: all 250ms cubic-bezier(0.215, 0.610, 0.355, 1.000);
  transform-origin: center;
}

${cssRules}`;
  };

  const generateHTMLCode = () => {
    if (!transforms.length) return '';
    
    const letters = inputText.split('').map((char, index) => 
      char === ' ' ? ' ' : `<span class="word-art-letter letter-${index}">${char}</span>`
    ).join('');

    return `<div class="word-art-container">
  ${letters}
</div>`;
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text-primary">WordWarp</h1>
              <p className="text-sm text-text-secondary">Transform words into art</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-surface rounded-xl p-6 shadow-card">
              <h2 className="text-lg font-semibold mb-4 text-text-primary">Create Your Art</h2>
              <div className="space-y-4">
                <TextInput
                  value={inputText}
                  onChange={handleTextChange}
                  placeholder="Enter a word or phrase..."
                />
                
                <button
                  onClick={() => generateNewTransforms()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Regenerate
                </button>
              </div>
            </div>

            <PresetSelector
              selectedPreset={selectedPreset}
              onPresetChange={handlePresetChange}
            />

            <div className="bg-surface rounded-xl p-6 shadow-card">
              <button
                onClick={() => setShowCustomization(!showCustomization)}
                className="w-full flex items-center justify-between text-left mb-4"
              >
                <h3 className="text-lg font-semibold text-text-primary">Customize</h3>
                <div className={`transform transition-transform ${showCustomization ? 'rotate-180' : ''}`}>
                  ↓
                </div>
              </button>
              
              {showCustomization && (
                <CustomizationPanel
                  settings={customSettings}
                  onChange={handleCustomSettingsChange}
                />
              )}
            </div>

            <ExportOptions onExport={handleExport} />
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-xl p-6 lg:p-8 shadow-card min-h-[400px] flex items-center justify-center">
              <WordArtDisplay
                ref={wordArtRef}
                text={inputText}
                transforms={transforms}
                className="word-art-container"
              />
            </div>

            {/* Code Section */}
            <div className="mt-6 bg-surface rounded-xl p-6 shadow-card">
              <button
                onClick={() => setShowCode(!showCode)}
                className="flex items-center gap-2 text-text-primary hover:text-primary transition-colors"
              >
                <Code className="w-5 h-5" />
                <span className="font-medium">View Generated Code</span>
                <div className={`transform transition-transform ${showCode ? 'rotate-180' : ''}`}>
                  ↓
                </div>
              </button>
              
              {showCode && (
                <div className="mt-4 space-y-4">
                  <CodeBlock
                    title="HTML"
                    code={generateHTMLCode()}
                    language="html"
                  />
                  <CodeBlock
                    title="CSS"
                    code={generateCSSCode()}
                    language="css"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-surface bg-surface/50 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-text-secondary">
            <p>© 2024 WordWarp. Transform your words into stunning visual art.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;