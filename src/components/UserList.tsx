import React from 'react';
import { User } from '../types';
import { Mic, MicOff, Eye, EyeOff, Crown } from 'lucide-react';

interface UserListProps {
  users: User[];
  currentUser: User | null;
}

export const UserList: React.FC<UserListProps> = ({ users, currentUser }) => {
  return (
    <div className="p-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Collaborators
        </h3>
        <span className="text-xs text-gray-500 bg-gray-700 px-2 py-1 rounded-full">
          {users.length} online
        </span>
      </div>
      
      <div className="space-y-2">
        {users.map((user) => (
          <div
            key={user.id}
            className={`flex items-center space-x-3 p-2 rounded-lg transition-all duration-150 ${
              user.id === currentUser?.id 
                ? 'bg-blue-600/20 border border-blue-500/30' 
                : user.isActive
                ? 'bg-green-600/10 border border-green-500/20'
                : 'bg-gray-700/50'
            }`}
          >
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold relative"
              style={{ backgroundColor: user.color }}
            >
              {user.avatar}
              <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-gray-800 ${
                user.isActive ? 'bg-green-400' : 'bg-gray-500'
              }`} />
            </div>
            
            {/* User info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-1">
                <span className="text-sm font-medium text-white truncate">
                  {user.name}
                </span>
                {user.id === currentUser?.id && (
                  <Crown className="w-3 h-3 text-yellow-400" title="You" />
                )}
              </div>
              <div className="flex items-center space-x-2 mt-0.5">
                <span className={`text-xs ${
                  user.isActive ? 'text-green-400' : 'text-gray-500'
                }`}>
                  {user.isActive ? 'Active' : 'Away'}
                </span>
                {user.isTyping && (
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-0.5">
                      <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-xs text-blue-400">typing</span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Status indicators */}
            <div className="flex items-center space-x-1">
              {user.voiceConnected && (
                user.isMuted ? (
                  <MicOff className="w-3 h-3 text-red-400" title="Voice muted" />
                ) : (
                  <Mic className="w-3 h-3 text-green-400" title="Voice active" />
                )
              )}
              
              {user.cursor && (
                <Eye className="w-3 h-3 text-blue-400" title="Viewing code" />
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Invite section */}
      <div className="mt-4 pt-3 border-t border-gray-700">
        <button className="w-full px-3 py-2 text-xs bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:scale-105">
          Invite Collaborator
        </button>
      </div>
    </div>
  );
};