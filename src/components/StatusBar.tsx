import React from 'react';
import { FileItem } from '../types';
import { Wifi, WifiOff, Users, Globe } from 'lucide-react';
import { getLanguageIcon } from '../utils/fileIcons';

interface StatusBarProps {
  isConnected: boolean;
  activeFile: FileItem;
  userCount: number;
  language?: string;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  isConnected,
  activeFile,
  userCount,
  language
}) => {
  return (
    <div className="h-6 bg-blue-600 text-white text-xs flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        {/* Connection status */}
        <div className="flex items-center space-x-1">
          {isConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
          <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
        
        {/* File info */}
        <div className="flex items-center space-x-1">
          <span className="text-sm">{getLanguageIcon(activeFile.language)}</span>
          <span>{activeFile.name}</span>
          {activeFile.language && (
            <>
              <span>•</span>
              <span className="uppercase">{activeFile.language}</span>
            </>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* User count */}
        <div className="flex items-center space-x-1">
          <Users className="w-3 h-3" />
          <span>{userCount} collaborator{userCount !== 1 ? 's' : ''}</span>
        </div>
        
        {/* Real-time indicator */}
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
          <span>Live</span>
        </div>
        
        {/* Server location */}
        <div className="flex items-center space-x-1">
          <Globe className="w-3 h-3" />
          <span>US-East</span>
        </div>
      </div>
    </div>
  );
};