import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { useChatStore } from '../store/useChatStore';

const ChatInput = () => {
  const [input, setInput] = useState('');
  const { activeChatId, addMessage, selectedEngine } = useChatStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = async () => {
    if (!input.trim() || !activeChatId) return;

    const userMessage = input.trim();
    setInput('');
    addMessage(activeChatId, { role: 'user', content: userMessage });

    // Mock AI response
    setTimeout(() => {
      const responses = [
        `As your ${selectedEngine} assistant, I've analyzed your request: "${userMessage}". How else can I help?`,
        "That's an interesting perspective. Let me think about that...",
        "I'm processing your request. Here's what I found...",
        "Could you tell me more about that?",
        "I understand. Let's explore this further."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addMessage(activeChatId, { role: 'ai', content: randomResponse });
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <div className="p-4 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto relative">
        <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-2xl p-1 shadow-sm focus-within:ring-2 focus-within:ring-black/5 focus-within:border-black/20 transition-all">
          <div className="pl-3 text-gray-400">
            <Sparkles size={18} />
          </div>
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything..."
            className="w-full bg-transparent px-3 py-3 text-sm focus:outline-none resize-none max-h-32"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-2.5 bg-black text-white rounded-xl hover:bg-gray-800 disabled:bg-gray-200 disabled:text-gray-400 transition-all shadow-sm flex-shrink-0 mr-1"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-3">
          DaivAI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
