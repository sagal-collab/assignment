import React, { useState } from 'react';
import { MessageSquare, MoreVertical, Edit2, Trash2, Check, X } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';
import { ChatSession } from '../types/chat';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatItemProps {
  chat: ChatSession;
}

import { motion, AnimatePresence } from 'framer-motion';

const ChatItem = ({ chat }: ChatItemProps) => {
  const { activeChatId, setActiveChat, deleteChat, updateChatTitle } = useChatStore();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(chat.title);
  const [showOptions, setShowOptions] = useState(false);

  const isActive = activeChatId === chat.id;

  const handleUpdateTitle = () => {
    if (title.trim()) {
      updateChatTitle(chat.id, title.trim());
    }
    setIsEditing(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this chat?")) {
      deleteChat(chat.id);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      onClick={() => setActiveChat(chat.id)}
      onMouseEnter={() => setShowOptions(true)}
      onMouseLeave={() => setShowOptions(false)}
      className={cn(
        "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200",
        isActive ? "bg-gray-100" : "hover:bg-gray-100"
      )}
    >
      <MessageSquare size={16} className={cn(isActive ? "text-black" : "text-gray-400")} />
      
      {isEditing ? (
        <div className="flex-1 flex items-center gap-1 min-w-0" onClick={(e) => e.stopPropagation()}>
          <input
            autoFocus
            className="flex-1 bg-white border border-gray-300 rounded px-1 py-0.5 text-sm focus:outline-none focus:ring-1 focus:ring-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleUpdateTitle();
              if (e.key === 'Escape') setIsEditing(false);
            }}
          />
          <button onClick={handleUpdateTitle} className="text-green-600 hover:bg-green-50 p-0.5 rounded">
            <Check size={14} />
          </button>
          <button onClick={() => setIsEditing(false)} className="text-red-600 hover:bg-red-50 p-0.5 rounded">
            <X size={14} />
          </button>
        </div>
      ) : (
        <span className={cn(
          "flex-1 text-sm truncate font-medium",
          isActive ? "text-gray-900" : "text-gray-600"
        )}>
          {chat.title}
        </span>
      )}

      {!isEditing && (isActive || showOptions) && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
            className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-red-600"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ChatItem;
