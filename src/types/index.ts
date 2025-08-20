export interface User {
  id: string;
  name: string;
  color: string;
  avatar: string;
  isActive?: boolean;
  cursor?: {
    line: number;
    column: number;
  };
  voiceConnected?: boolean;
  isMuted?: boolean;
  isTyping?: boolean;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  language?: string;
  children?: FileItem[];
}

export interface ChatMessage {
  id: string;
  user: User;
  content: string;
  timestamp: Date;
}

export interface WebSocketMessage {
  type: string;
  [key: string]: any;
}