import React from 'react';
import { Plus, MessageSquare } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';
import ChatList from './ChatList';

const Sidebar = () => {
  const addChat = useChatStore((state) => state.addChat);

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-6 px-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">D</span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight">DaivAI</h1>
        </div>
        
        <button
          onClick={addChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <ChatList />
      </div>
      
      <div className="p-4 border-t border-gray-200 text-xs text-gray-400 text-center">
        © 2026 DaivAI
      </div>
    </aside>
  );
};

export default Sidebar;
