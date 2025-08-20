import { useState, useEffect } from 'react';
import { User } from '../types';

const SAMPLE_USERS: User[] = [
  {
    id: '1',
    name: 'Anirudh',
    color: '#3B82F6',
    avatar: 'AC',
    isActive: true,
    cursor: { line: 5, column: 12 },
    voiceConnected: true,
    isMuted: false,
    isTyping: false
  },
  {
    id: '2',
    name: 'Happy',
    color: '#8B5CF6',
    avatar: 'BW',
    isActive: true,
    cursor: { line: 15, column: 8 },
    voiceConnected: true,
    isMuted: true,
    isTyping: true
  },
  {
    id: '3',
    name: 'Baman',
    color: '#10B981',
    avatar: 'CD',
    isActive: false,
    voiceConnected: false,
    isMuted: false,
    isTyping: false
  },
  {
    id: '4',
    name: 'ankit',
    color: '#F59E0B',
    avatar: 'DK',
    isActive: true,
    cursor: { line: 25, column: 15 },
    voiceConnected: true,
    isMuted: false,
    isTyping: false
  }
];

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>(SAMPLE_USERS);
  const [currentUser] = useState<User>({
    id: 'current',
    name: 'You',
    color: '#EF4444',
    avatar: 'YU',
    isActive: true,
    voiceConnected: false,
    isMuted: false
  });

  useEffect(() => {
    // Simulate user activity changes
    const interval = setInterval(() => {
      setUsers(prevUsers => 
        prevUsers.map(user => ({
          ...user,
          isTyping: Math.random() > 0.8,
          cursor: user.cursor ? {
            line: user.cursor.line + Math.floor(Math.random() * 3) - 1,
            column: user.cursor.column + Math.floor(Math.random() * 5) - 2
          } : undefined
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return {
    users,
    currentUser,
    setUsers
  };
};