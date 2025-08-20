import React from 'react';
import { Mic, MicOff, PhoneCall, PhoneOff, Volume2, VolumeX } from 'lucide-react';
import { User } from '../types';

interface VoiceControlsProps {
  isConnected: boolean;
  isMuted: boolean;
  onToggleConnection: () => void;
  onToggleMute: () => void;
  users: User[];
}

export const VoiceControls: React.FC<VoiceControlsProps> = ({
  isConnected,
  isMuted,
  onToggleConnection,
  onToggleMute,
  users
}) => {
  return (
    <div className="absolute top-4 right-4 z-10">
      <div className="flex items-center space-x-2 bg-black/70 backdrop-blur-sm rounded-xl p-3 border border-gray-600/50">
        {/* Voice connection status */}
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            isConnected ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
          }`} />
          <span className="text-xs text-gray-300">
            {isConnected ? 'Voice Connected' : 'Voice Disconnected'}
          </span>
        </div>
        
        <div className="w-px h-4 bg-gray-600" />
        
        {/* Voice controls */}
        <button
          onClick={onToggleConnection}
          className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
            isConnected
              ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
              : 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
          }`}
          title={isConnected ? 'Disconnect Voice' : 'Connect Voice'}
        >
          {isConnected ? <PhoneOff className="w-4 h-4" /> : <PhoneCall className="w-4 h-4" />}
        </button>
        
        {isConnected && (
          <button
            onClick={onToggleMute}
            className={`p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
              isMuted
                ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30'
                : 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30'
            }`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        )}
        
        {/* Active voice users */}
        {users.length > 0 && (
          <>
            <div className="w-px h-4 bg-gray-600" />
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-gray-400" />
              <div className="flex -space-x-1">
                {users.slice(0, 3).map((user) => (
                  <div
                    key={user.id}
                    className={`w-6 h-6 rounded-full border-2 border-gray-800 flex items-center justify-center text-xs font-bold ${
                      user.isMuted ? 'opacity-50' : ''
                    }`}
                    style={{ backgroundColor: user.color }}
                    title={`${user.name} ${user.isMuted ? '(muted)' : '(speaking)'}`}
                  >
                    {user.avatar}
                    {!user.isMuted && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    )}
                  </div>
                ))}
                {users.length > 3 && (
                  <div className="w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-800 flex items-center justify-center text-xs font-bold text-white">
                    +{users.length - 3}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};