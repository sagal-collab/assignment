import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { ChatState, ChatSession, Message, AIEngine } from '../types/chat';

interface ChatActions {
  addChat: () => void;
  deleteChat: (id: string) => void;
  updateChatTitle: (id: string, title: string) => void;
  setActiveChat: (id: string) => void;
  setEngine: (engine: AIEngine) => void;
  addMessage: (chatId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  deleteMessage: (chatId: string, messageId: string) => void;
  editMessage: (chatId: string, messageId: string, content: string) => void;
}

export const useChatStore = create<ChatState & ChatActions>()(
  persist(
    (set) => ({
      chats: [],
      activeChatId: null,
      selectedEngine: "Neural Nexus",

      addChat: () => set((state) => {
        const newChat: ChatSession = {
          id: uuidv4(),
          title: "New Chat",
          messages: [],
        };
        return {
          chats: [newChat, ...state.chats],
          activeChatId: newChat.id,
        };
      }),

      deleteChat: (id) => set((state) => ({
        chats: state.chats.filter((chat) => chat.id !== id),
        activeChatId: state.activeChatId === id ? (state.chats.find(c => c.id !== id)?.id || null) : state.activeChatId,
      })),

      updateChatTitle: (id, title) => set((state) => ({
        chats: state.chats.map((chat) => chat.id === id ? { ...chat, title } : chat),
      })),

      setActiveChat: (id) => set({ activeChatId: id }),

      setEngine: (selectedEngine) => set({ selectedEngine }),

      addMessage: (chatId, message) => set((state) => ({
        chats: state.chats.map((chat) => 
          chat.id === chatId 
            ? { 
                ...chat, 
                messages: [...chat.messages, { ...message, id: uuidv4(), timestamp: Date.now() }] 
              } 
            : chat
        ),
      })),

      deleteMessage: (chatId, messageId) => set((state) => ({
        chats: state.chats.map((chat) => 
          chat.id === chatId 
            ? { ...chat, messages: chat.messages.filter(m => m.id !== messageId) } 
            : chat
        ),
      })),

      editMessage: (chatId, messageId, content) => set((state) => ({
        chats: state.chats.map((chat) => 
          chat.id === chatId 
            ? { 
                ...chat, 
                messages: chat.messages.map(m => m.id === messageId ? { ...m, content } : m) 
              } 
            : chat
        ),
      })),
    }),
    {
      name: 'daiv-ai-storage',
    }
  )
);
