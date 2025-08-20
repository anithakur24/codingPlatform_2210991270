import React from 'react';
import { Terminal, X, Copy, Download } from 'lucide-react';

interface OutputPanelProps {
  output: string;
  onClear: () => void;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({ output, onClear }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'output.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full bg-gray-900 border-t border-gray-700 flex flex-col">
      {/* Output header */}
      <div className="h-10 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium text-white">Output</span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="p-1 text-gray-400 hover:text-white transition-colors rounded"
            title="Copy output"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={handleDownload}
            className="p-1 text-gray-400 hover:text-white transition-colors rounded"
            title="Download output"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={onClear}
            className="p-1 text-gray-400 hover:text-white transition-colors rounded"
            title="Clear output"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Output content */}
      <div className="flex-1 overflow-y-auto p-4">
        {output ? (
          <pre className="text-sm text-gray-100 font-mono whitespace-pre-wrap leading-relaxed">
            {output}
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <Terminal className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No output yet. Run your code to see results here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};