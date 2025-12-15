import React from 'react';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  items: string[];
  gradient?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, items, gradient = "from-blue-500 to-cyan-500" }) => {
  return (
    <div className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-white/20 transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
      <div className="h-full bg-[#0b0f19] rounded-xl p-6 relative overflow-hidden border border-white/5">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} opacity-5 blur-2xl rounded-full -mr-16 -mt-16 transition-opacity group-hover:opacity-10`}></div>
        
        <div className="relative z-10">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg shadow-blue-900/20`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
            {title}
          </h3>
          
          <ul className="space-y-3">
            {items.map((item, index) => (
              <li key={index} className="flex items-start text-sm text-gray-400">
                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${gradient} mr-2 flex-shrink-0`} />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};