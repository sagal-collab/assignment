import React, { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { useChatStore } from './store/useChatStore';

function App() {
  const { chats, addChat, activeChatId } = useChatStore();

  useEffect(() => {
    if (chats.length === 0) {
      addChat();
    }
  }, [chats.length, addChat]);

  return (
    <div className="flex h-screen w-full bg-white text-gray-900 overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <ChatWindow />
      </main>
    </div>
  );
}

export default App;
