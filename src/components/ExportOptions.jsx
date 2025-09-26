import React, { useState } from 'react';
import { Download, Image, FileImage } from 'lucide-react';
import Button from './Button';

const ExportOptions = ({ onExport, isLoading }) => {
  const [exportType, setExportType] = useState('image');

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-text-primary">Export Options</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          onClick={() => setExportType('image')}
          className={`
            p-4 rounded-lg border-2 cursor-pointer transition-all
            ${exportType === 'image' 
              ? 'border-primary bg-blue-50' 
              : 'border-gray-200 hover:border-primary'
            }
          `}
        >
          <div className="flex items-center space-x-3">
            <Image className="w-6 h-6 text-primary" />
            <div>
              <div className="font-medium">Static Image</div>
              <div className="text-sm text-text-secondary">PNG/JPG - $0.50</div>
            </div>
          </div>
        </div>

        <div
          onClick={() => setExportType('gif')}
          className={`
            p-4 rounded-lg border-2 cursor-pointer transition-all
            ${exportType === 'gif' 
              ? 'border-primary bg-blue-50' 
              : 'border-gray-200 hover:border-primary'
            }
          `}
        >
          <div className="flex items-center space-x-3">
            <FileImage className="w-6 h-6 text-primary" />
            <div>
              <div className="font-medium">Animated GIF</div>
              <div className="text-sm text-text-secondary">Animated - $1.00</div>
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={() => onExport(exportType)}
        disabled={isLoading}
        className="w-full flex items-center justify-center space-x-2"
      >
        <Download className="w-4 h-4" />
        <span>{isLoading ? 'Processing...' : `Export ${exportType === 'image' ? 'Image' : 'GIF'}`}</span>
      </Button>
    </div>
  );
};

export default ExportOptions;