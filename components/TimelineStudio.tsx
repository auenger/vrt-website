import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, Camera, MousePointer2, Eye, FileJson, AlertCircle } from 'lucide-react';

const MOCK_SCRIPT = [
  {
    step: 1,
    time: "00:02",
    action: "click",
    prompt: "Click the red 'Login' button in the top right",
    status: "success",
    coords: { x: 850, y: 40 }
  },
  {
    step: 2,
    time: "00:05",
    action: "input",
    prompt: "Enter 'user@example.com' into the email field",
    status: "success",
    coords: { x: 400, y: 300 }
  },
  {
    step: 3,
    time: "00:08",
    action: "verify",
    prompt: "Verify text 'Welcome, Zhang San' is visible",
    status: "processing",
    coords: { x: 100, y: 100 }
  }
];

export const TimelineStudio = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % MOCK_SCRIPT.length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <div className="w-full max-w-5xl mx-auto glass-panel rounded-xl overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row h-[600px]">
      
      {/* Left: Visual Preview (The "Video") */}
      <div className="flex-1 bg-[#0f1115] relative flex flex-col">
        {/* Mock Browser Header */}
        <div className="h-10 bg-[#1a1d24] border-b border-white/5 flex items-center px-4 space-x-2">
          <div className="flex space-x-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
          </div>
          <div className="flex-1 bg-[#0b0f19] h-6 rounded text-[10px] text-gray-500 flex items-center px-3 font-mono">
            https://app.example.com/dashboard
          </div>
        </div>

        {/* Viewport Content */}
        <div className="flex-1 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/5 to-purple-900/5"></div>
          
          {/* Simulated Elements */}
          <div className="absolute top-10 right-10 px-4 py-2 bg-red-500/80 rounded shadow-lg shadow-red-500/20 text-xs text-white">Login</div>
          <div className="text-center space-y-4 opacity-50">
             <div className="w-32 h-32 mx-auto rounded-full bg-white/5 animate-pulse"></div>
             <div className="w-64 h-4 mx-auto rounded bg-white/5"></div>
             <div className="w-48 h-4 mx-auto rounded bg-white/5"></div>
          </div>

          {/* AI Overlay Layer */}
          <div className="absolute inset-0 pointer-events-none">
             {MOCK_SCRIPT[activeStep].action === 'click' && (
               <div className="absolute top-10 right-10 w-20 h-10 border-2 border-green-400 rounded shadow-[0_0_15px_rgba(74,222,128,0.5)] flex items-center justify-center">
                  <span className="absolute -top-6 bg-green-500 text-black text-[9px] px-1 rounded font-bold">CONFIDENCE 98%</span>
               </div>
             )}
             {MOCK_SCRIPT[activeStep].action === 'verify' && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center backdrop-blur-[2px]">
                   <div className="bg-black/80 px-6 py-3 rounded-xl border border-blue-500/30 flex items-center gap-3 animate-float">
                      <Eye className="w-5 h-5 text-blue-400" />
                      <span className="text-sm text-blue-100">Analyzing Semantics...</span>
                   </div>
                </div>
             )}
          </div>
        </div>

        {/* Timeline Controls */}
        <div className="h-16 bg-[#131620] border-t border-white/5 flex items-center px-4 justify-between">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsPlaying(!isPlaying)}
               className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
             >
               {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
             </button>
             <div className="text-xs font-mono text-gray-400">
               {MOCK_SCRIPT[activeStep].time} / 00:15
             </div>
          </div>
          
          {/* Timeline Bars */}
          <div className="flex-1 mx-8 h-8 flex items-center gap-1">
             {MOCK_SCRIPT.map((s, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer relative group ${i === activeStep ? 'flex-[2] bg-blue-500' : 'flex-1 bg-white/10'}`}
                  onClick={() => setActiveStep(i)}
                >
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black px-2 py-1 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 border border-white/10 transition-opacity">
                    {s.action.toUpperCase()}
                  </div>
                </div>
             ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
             <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">DEBUG MODE</span>
          </div>
        </div>
      </div>

      {/* Right: Script / JSON Logic */}
      <div className="w-full md:w-80 bg-[#0b0f19] border-l border-white/5 flex flex-col">
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <FileJson className="w-4 h-4 text-purple-400" />
            Live Script
          </h3>
          <span className="text-[10px] text-gray-500">Auto-Generated</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {MOCK_SCRIPT.map((step, idx) => (
            <div 
              key={idx} 
              className={`p-3 rounded-lg border transition-all duration-300 ${
                idx === activeStep 
                  ? 'bg-blue-500/5 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                  : 'bg-white/5 border-transparent opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-gray-400">STEP {step.step}</span>
                {step.action === 'click' && <MousePointer2 className="w-3 h-3 text-green-400" />}
                {step.action === 'verify' && <Eye className="w-3 h-3 text-purple-400" />}
                {step.action === 'input' && <div className="w-3 h-3 rounded-sm border border-yellow-400" />}
              </div>
              <p className="text-xs text-gray-200 leading-relaxed font-medium">
                "{step.prompt}"
              </p>
              
              {idx === activeStep && (
                <div className="mt-3 pt-3 border-t border-white/5 text-[10px] font-mono text-gray-500 flex flex-col gap-1">
                   <div className="flex justify-between">
                     <span>Screenshot:</span>
                     <span className="text-blue-400">step_0{step.step}.png</span>
                   </div>
                   <div className="flex justify-between">
                     <span>Confidence:</span>
                     <span className="text-green-400">0.98</span>
                   </div>
                </div>
              )}
            </div>
          ))}
          
          <div className="p-3 rounded-lg border border-dashed border-white/10 flex items-center justify-center text-xs text-gray-500 hover:text-gray-300 hover:border-white/20 cursor-pointer transition-colors h-24">
            + Record Next Step
          </div>
        </div>
      </div>
    </div>
  );
};