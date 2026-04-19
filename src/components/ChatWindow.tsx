import React, { useRef, useEffect } from 'react';
import Header from './Header';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { useChatStore } from '../store/useChatStore';
import { Sparkles } from 'lucide-react';

const ChatWindow = () => {
  const { activeChatId, chats } = useChatStore();
  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeChat?.messages]);

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-white">
        <Sparkles size={48} className="mb-4 text-gray-200" />
        <p>Select a chat or start a new one</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white relative">
      <Header />
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 py-8 scroll-smooth"
      >
        <div className="max-w-3xl mx-auto">
          {activeChat.messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center mt-32 text-center">
              <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Sparkles size={32} className="text-gray-400" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">How can I help you today?</h2>
              <p className="text-gray-500 text-sm max-w-sm">
                Select an AI engine above and start a conversation. I can help with writing, analysis, or just a friendly chat.
              </p>
            </div>
          ) : (
            activeChat.messages.map((message) => (
              <MessageBubble 
                key={message.id} 
                message={message} 
                chatId={activeChat.id} 
              />
            ))
          )}
        </div>
      </div>

      <ChatInput />
    </div>
  );
};

export default ChatWindow;
