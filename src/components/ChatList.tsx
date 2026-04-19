import React from 'react';
import { useChatStore } from '../store/useChatStore';
import ChatItem from './ChatItem';

import { AnimatePresence } from 'framer-motion';

const ChatList = () => {
  const chats = useChatStore((state) => state.chats);

  return (
    <div className="space-y-1 px-3">
      <div className="px-3 mb-2">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Recent Chats</span>
      </div>
      <AnimatePresence mode="popLayout">
        {chats.map((chat) => (
          <ChatItem key={chat.id} chat={chat} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ChatList;
