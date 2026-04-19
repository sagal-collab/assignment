export type Role = "user" | "ai";

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
}

export type AIEngine = "Neural Nexus" | "Cerebral Prime" | "Synapse Ultra" | "Logic Core";

export interface ChatState {
  chats: ChatSession[];
  activeChatId: string | null;
  selectedEngine: AIEngine;
}
