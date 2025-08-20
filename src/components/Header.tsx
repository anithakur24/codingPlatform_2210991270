import React from 'react';
import { Play, Sidebar, MessageSquare, Terminal, Users, Wifi, WifiOff } from 'lucide-react';

interface HeaderProps {
  isConnected: boolean;
  onRunCode: () => void;
  onToggleSidebar: () => void;
  onToggleChat: () => void;
  onToggleOutput: () => void;
  sidebarVisible: boolean;
  chatVisible: boolean;
  outputVisible: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  isConnected,
  onRunCode,
  onToggleSidebar,
  onToggleChat,
  onToggleOutput,
  sidebarVisible,
  chatVisible,
  outputVisible
}) => {
  return (
    <header className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-sm font-bold text-white">CM</span>
          </div>
          <h1 className="text-xl font-bold text-white">CodeMate</h1>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
            isConnected 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-red-500/20 text-red-400'
          }`}>
            {isConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={onRunCode}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
        >
          <Play className="w-4 h-4" />
          <span>Run Code</span>
        </button>
        
        <div className="w-px h-6 bg-gray-600 mx-2" />
        
        <button
          onClick={onToggleSidebar}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
            sidebarVisible 
              ? 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30' 
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
          title="Toggle Sidebar"
        >
          <Sidebar className="w-5 h-5" />
        </button>
        
        <button
          onClick={onToggleChat}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
            chatVisible 
              ? 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30' 
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
          title="Toggle Chat"
        >
          <MessageSquare className="w-5 h-5" />
        </button>
        
        <button
          onClick={onToggleOutput}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
            outputVisible 
              ? 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30' 
              : 'text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
          title="Toggle Output"
        >
          <Terminal className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};