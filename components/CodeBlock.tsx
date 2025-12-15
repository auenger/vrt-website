import React from 'react';
import { Copy, Check } from 'lucide-react';

export const CodeBlock: React.FC<{ code: string, language?: string, label?: string }> = ({ code, language = 'bash', label }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-lg overflow-hidden border border-white/10 bg-[#0F1219] my-4">
      {label && (
        <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
          <span className="text-xs text-gray-400 font-mono">{label}</span>
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
          </div>
        </div>
      )}
      <div className="p-4 overflow-x-auto font-mono text-sm text-blue-100">
        <pre>{code}</pre>
      </div>
      <button 
        onClick={handleCopy}
        className="absolute top-2 right-2 p-2 rounded-md bg-white/5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10 hover:text-white"
      >
        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
};