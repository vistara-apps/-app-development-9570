import React from 'react';
import { Download, Image, Film } from 'lucide-react';

const ExportButton = ({ icon: Icon, label, price, onClick, type }) => {
  return (
    <button
      onClick={() => onClick(type)}
      className="flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-lg hover:border-primary transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="text-left">
          <h4 className="font-medium text-text-primary">{label}</h4>
          <p className="text-sm text-text-secondary">{price}</p>
        </div>
      </div>
      <Download className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors" />
    </button>
  );
};

const ExportOptions = ({ onExport }) => {
  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <h3 className="text-lg font-semibold mb-4 text-text-primary">Export Your Art</h3>
      <div className="space-y-3">
        <ExportButton
          icon={Image}
          label="High-Quality Image"
          price="$0.50"
          onClick={onExport}
          type="image"
        />
        <ExportButton
          icon={Film}
          label="Animated GIF"
          price="$1.00"
          onClick={onExport}
          type="gif"
        />
      </div>
      <p className="text-xs text-text-secondary mt-4 text-center">
        Secure payment via Web3 wallet
      </p>
    </div>
  );
};

export default ExportOptions;