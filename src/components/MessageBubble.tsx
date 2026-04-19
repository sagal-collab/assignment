import React, { useState } from 'react';
import { MoreVertical, Edit2, Trash2, Check, X } from 'lucide-react';
import { Message } from '../types/chat';
import { useChatStore } from '../store/useChatStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MessageBubbleProps {
  message: Message;
  chatId: string;
}

import { motion } from 'framer-motion';

const MessageBubble = ({ message, chatId }: MessageBubbleProps) => {
  const { deleteMessage, editMessage } = useChatStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const [showActions, setShowActions] = useState(false);

  const isUser = message.role === "user";

  const handleEdit = () => {
    if (editContent.trim()) {
      editMessage(chatId, message.id, editContent.trim());
    }
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Delete this message?")) {
      deleteMessage(chatId, message.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group flex w-full mb-6",
        isUser ? "justify-end" : "justify-start"
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className={cn(
        "max-w-[80%] relative",
        isUser ? "items-end" : "items-start"
      )}>
        <div className={cn(
          "flex items-center gap-2 mb-1 px-1",
          isUser ? "flex-row-reverse" : "flex-row"
        )}>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {isUser ? "You" : "AI Assistant"}
          </span>
          <span className="text-[10px] text-gray-300">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className="relative group">
          {isEditing ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm min-w-[300px]">
              <textarea
                autoFocus
                className="w-full bg-transparent text-sm focus:outline-none resize-none"
                rows={3}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-700">
                  Cancel
                </button>
                <button onClick={handleEdit} className="px-3 py-1 text-xs font-medium bg-black text-white rounded-lg hover:bg-gray-800">
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div className={cn(
              "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
              isUser 
                ? "bg-black text-white rounded-tr-none" 
                : "bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200"
            )}>
              {message.content}
            </div>
          )}

          {!isEditing && isUser && showActions && (
            <div className={cn(
              "absolute top-0 -left-12 flex flex-col gap-1 transition-opacity",
              "opacity-0 group-hover:opacity-100"
            )}>
              <button onClick={() => setIsEditing(true)} className="p-1.5 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 text-gray-400 hover:text-black">
                <Edit2 size={12} />
              </button>
              <button onClick={handleDelete} className="p-1.5 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 text-gray-400 hover:text-red-600">
                <Trash2 size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
