import React from 'react';
import { ChevronDown, Cpu } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';
import { AIEngine } from '../types/chat';

const engines: AIEngine[] = ["Neural Nexus", "Cerebral Prime", "Synapse Ultra", "Logic Core"];

const Header = () => {
  const { selectedEngine, setEngine } = useChatStore();

  return (
    <header className="h-16 flex-shrink-0 border-b border-gray-200 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg">
          <Cpu size={16} className="text-gray-500" />
          <select
            value={selectedEngine}
            onChange={(e) => setEngine(e.target.value as AIEngine)}
            className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer appearance-none pr-6 relative"
            style={{ backgroundImage: 'none' }}
          >
            {engines.map((engine) => (
              <option key={engine} value={engine}>{engine}</option>
            ))}
          </select>
          <div className="pointer-events-none -ml-5">
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center text-xs font-bold text-gray-600">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;
