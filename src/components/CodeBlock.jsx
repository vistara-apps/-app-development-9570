import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CodeBlock = ({ html, css, variant = 'html' }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('html');

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-surface rounded-lg border border-gray-200 overflow-hidden">
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('html')}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === 'html' 
              ? 'bg-primary text-white' 
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          HTML
        </button>
        <button
          onClick={() => setActiveTab('css')}
          className={`px-4 py-2 text-sm font-medium ${
            activeTab === 'css' 
              ? 'bg-primary text-white' 
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          CSS
        </button>
      </div>
      
      <div className="relative">
        <pre className="code-block p-4 text-sm overflow-x-auto bg-gray-50 text-text-primary">
          <code>{activeTab === 'html' ? html : css}</code>
        </pre>
        <button
          onClick={() => copyToClipboard(activeTab === 'html' ? html : css)}
          className="absolute top-2 right-2 p-2 bg-surface rounded-md shadow-sm hover:shadow-md transition-shadow"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-text-secondary" />}
        </button>
      </div>
    </div>
  );
};

export default CodeBlock;