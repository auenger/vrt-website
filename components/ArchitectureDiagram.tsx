import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layers, MonitorPlay, Cpu, Bot, Code, LayoutTemplate, Terminal } from 'lucide-react';

const NodeCard = ({ icon: Icon, title, sub, color = "blue", className = "" }: { icon: any, title: string, sub?: string, color?: string, className?: string }) => (
  <div className={`flex flex-col items-center justify-center p-4 rounded-xl glass-panel border-${color}-500/20 bg-opacity-10 min-w-[140px] text-center transition-all hover:scale-105 hover:border-${color}-500/50 hover:shadow-lg shadow-${color}-500/10 ${className}`}>
    <Icon className={`w-8 h-8 mb-3 text-${color}-400`} />
    <h4 className="text-base font-bold text-gray-100">{title}</h4>
    {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
  </div>
);

const ConnectionLine = ({ vertical = false, label, height = "h-8", width = "w-8" }: { vertical?: boolean, label?: string, height?: string, width?: string }) => {
  if (vertical) {
    return (
      <div className={`flex flex-col items-center justify-center relative ${height}`}>
        <div className="w-px h-full bg-gradient-to-b from-gray-700 via-blue-500/50 to-gray-700"></div>
        {label && <span className="absolute bg-[#0b0f19] px-2 py-0.5 text-[9px] text-gray-400 uppercase tracking-wider border border-white/10 rounded z-10">{label}</span>}
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-center relative ${width}`}>
      <div className="h-px w-full bg-gradient-to-r from-gray-700 via-blue-500/50 to-gray-700"></div>
      {label && <span className="absolute bg-[#0b0f19] px-2 py-0.5 text-[9px] text-gray-400 uppercase tracking-wider border border-white/10 rounded whitespace-nowrap top-[-10px] z-10">{label}</span>}
    </div>
  );
};

export const ArchitectureDiagram: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full max-w-4xl mx-auto p-8 rounded-2xl glass-panel relative overflow-hidden my-8 border border-white/10 shadow-2xl bg-[#0b0f19]/80 backdrop-blur-xl">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center gap-2">

        {/* Top Level: UI */}
        <NodeCard icon={LayoutTemplate} title={t('architecture.diagram.react_frontend')} sub={t('architecture.diagram.renderer_process')} color="indigo" className="min-w-[150px]" />

        <ConnectionLine vertical label="IPC" height="h-12" />

        {/* Level 2: Main Process */}
        <NodeCard icon={Cpu} title={t('architecture.diagram.electron_main')} sub={t('architecture.diagram.orchestrator')} color="blue" className="min-w-[670px]" />

        <div className="flex w-full justify-center gap-16 mt-2">
          {/* Left Branch: Browser View */}
          <div className="flex flex-col items-center">
            <ConnectionLine vertical label="CDP (9222)" height="h-12" />
            <NodeCard icon={MonitorPlay} title={t('architecture.diagram.browser_view')} sub={t('architecture.diagram.target_window')} color="green" className="min-w-[140px]" />
          </div>

          {/* Right Branch: Recorder Manager */}
          <div className="flex flex-col items-center">
            <ConnectionLine vertical label={t('architecture.diagram.direct_control')} height="h-12" />
            <NodeCard icon={Layers} title={t('architecture.diagram.recorder_manager')} sub={t('architecture.diagram.state_logic')} color="purple" className="min-w-[160px]" />

            <div className="flex flex-col items-center relative mt-2">
              {/* Trunk */}
              <div className="h-6 w-px bg-gradient-to-b from-gray-700 via-blue-500/50 to-gray-700"></div>

              {/* Branch Connector (The Bracket) */}
              <div className="relative flex justify-center gap-10 pt-8">
                {/* The Bracket Line - Wider for 3 items */}
                <div className="absolute top-0 left-[18%] right-[18%] h-8 border-t border-l border-r border-gray-700/50 rounded-t-xl"></div>

                {/* Middle Line for Center Child */}
                <div className="absolute top-0 left-1/2 -ml-px h-8 w-px bg-gray-700/50"></div>

                {/* Left Child: Playwright */}
                <div className="flex flex-col items-center relative z-20">
                  <NodeCard icon={Terminal} title={t('architecture.diagram.playwright')} sub={t('architecture.diagram.broad_automation')} color="gray" className="min-w-[140px]" />

                  {/* Cross connection: A11y Tree */}
                  <div className="absolute top-8 left-full w-10 h-px border-t border-dashed border-pink-500/30 flex justify-center items-center">
                    <span className="absolute -top-4 text-[9px] text-pink-500/50 whitespace-nowrap bg-[#0b0f19] px-1">A11y</span>
                  </div>
                </div>

                {/* Center Child: Visual Agent */}
                <div className="flex flex-col items-center z-20">
                  <NodeCard icon={MonitorPlay} title={t('architecture.diagram.visual_agent')} sub={t('architecture.diagram.pure_vision')} color="cyan" className="min-w-[140px]" />
                </div>

                {/* Right Child: MCP Client */}
                <div className="flex flex-col items-center z-20">
                  <NodeCard icon={Code} title={t('architecture.diagram.mcp_client')} sub={t('architecture.diagram.ai_protocol')} color="pink" className="min-w-[140px]" />

                  <ConnectionLine vertical label="JSON-RPC" height="h-8" />

                  <NodeCard icon={Bot} title={t('architecture.diagram.ai_service')} sub={t('architecture.diagram.llm_inference')} color="amber" className="min-w-[140px]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cross connection visualization (Conceptual) */}


      </div>
    </div>
  );
};