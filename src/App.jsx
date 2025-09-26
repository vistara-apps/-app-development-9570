import React, { useState, useRef } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Palette, Code, Download, Wand2 } from 'lucide-react';

import TextInput from './components/TextInput';
import Button from './components/Button';
import PresetCard from './components/PresetCard';
import ColorPicker from './components/ColorPicker';
import SliderInput from './components/SliderInput';
import CodeBlock from './components/CodeBlock';
import ExportOptions from './components/ExportOptions';
import TextPreview from './components/TextPreview';

import { presets } from './data/presets';
import { usePaymentContext } from './hooks/usePaymentContext';
import { exportAsImage, exportAsGif, generateCodeSnippet } from './utils/exportUtils';

function App() {
  const [text, setText] = useState('WordWarp');
  const [selectedPreset, setSelectedPreset] = useState(presets[0]);
  const [customSettings, setCustomSettings] = useState({});
  const [showCustomization, setShowCustomization] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  
  const previewRef = useRef(null);
  const { createImageExportSession, createGifExportSession, isWalletConnected } = usePaymentContext();

  const handlePresetChange = (preset) => {
    setSelectedPreset(preset);
    setCustomSettings({});
  };

  const handleCustomSettingChange = (key, value) => {
    setCustomSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExport = async (exportType) => {
    if (!isWalletConnected) {
      alert('Please connect your wallet to export');
      return;
    }

    if (!previewRef.current) {
      alert('Nothing to export');
      return;
    }

    setIsExporting(true);
    setExportSuccess(false);

    try {
      // Process payment first
      if (exportType === 'image') {
        await createImageExportSession();
        await exportAsImage(previewRef.current, `wordwarp-${text.toLowerCase().replace(/\s+/g, '-')}.png`);
      } else {
        await createGifExportSession();
        await exportAsGif(previewRef.current, `wordwarp-${text.toLowerCase().replace(/\s+/g, '-')}.gif`);
      }
      
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    } catch (error) {
      alert(`Export failed: ${error.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  const currentSettings = { ...selectedPreset, ...customSettings };
  const { html, css } = generateCodeSnippet(text, selectedPreset, customSettings);

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-5 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Wand2 className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-text-primary">WordWarp</h1>
              <span className="text-sm text-text-secondary hidden sm:block">Transform words into visual art</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h2 className="text-xl font-semibold mb-4 text-text-primary">Text Input</h2>
              <TextInput
                value={text}
                onChange={setText}
                placeholder="Enter your text..."
              />
            </div>

            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h2 className="text-xl font-semibold mb-4 text-text-primary">Style Presets</h2>
              <div className="grid grid-cols-1 gap-3">
                {presets.map(preset => (
                  <PresetCard
                    key={preset.id}
                    preset={preset}
                    isSelected={selectedPreset.id === preset.id}
                    onClick={() => handlePresetChange(preset)}
                  />
                ))}
              </div>
            </div>

            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-text-primary">Customization</h2>
                <Button
                  variant="outline"
                  onClick={() => setShowCustomization(!showCustomization)}
                  className="text-sm px-3 py-1"
                >
                  <Palette className="w-4 h-4 mr-1" />
                  {showCustomization ? 'Hide' : 'Show'}
                </Button>
              </div>

              {showCustomization && (
                <div className="space-y-4">
                  <ColorPicker
                    colors={currentSettings.colors || []}
                    onColorChange={(colors) => handleCustomSettingChange('colors', colors)}
                    label="Color Palette"
                  />
                  
                  <SliderInput
                    label="Rotation Range"
                    value={currentSettings.rotationRange || 15}
                    onChange={(value) => handleCustomSettingChange('rotationRange', value)}
                    min={0}
                    max={45}
                  />
                  
                  <SliderInput
                    label="Scale Variation"
                    value={currentSettings.scaleRange || 0.3}
                    onChange={(value) => handleCustomSettingChange('scaleRange', value)}
                    min={0}
                    max={1}
                    step={0.1}
                  />
                  
                  <SliderInput
                    label="Base Scale"
                    value={currentSettings.baseScale || 1}
                    onChange={(value) => handleCustomSettingChange('baseScale', value)}
                    min={0.5}
                    max={2}
                    step={0.1}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Center Panel - Preview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h2 className="text-xl font-semibold mb-4 text-text-primary">Live Preview</h2>
              <TextPreview
                text={text}
                preset={selectedPreset}
                customSettings={customSettings}
                onRefUpdate={(ref) => { previewRef.current = ref; }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Export Options */}
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <ExportOptions
                  onExport={handleExport}
                  isLoading={isExporting}
                />
                {exportSuccess && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                    Export completed successfully!
                  </div>
                )}
                {!isWalletConnected && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm">
                    Connect your wallet to enable exports
                  </div>
                )}
              </div>

              {/* Code Generation */}
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-text-primary">Generated Code</h3>
                  <Button
                    variant="outline"
                    onClick={() => setShowCode(!showCode)}
                    className="text-sm px-3 py-1"
                  >
                    <Code className="w-4 h-4 mr-1" />
                    {showCode ? 'Hide' : 'Show'}
                  </Button>
                </div>

                {showCode && (
                  <CodeBlock html={html} css={css} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-surface border-t mt-12">
        <div className="max-w-6xl mx-auto px-5 py-6">
          <div className="text-center text-text-secondary text-sm">
            <p>WordWarp - Transform your words into stunning visual art</p>
            <p className="mt-2">Connect your wallet to export high-quality images and GIFs</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;