import { useState, useEffect, useCallback } from 'react';
import { WebSocketMessage } from '../types';

export const useWebSocket = (url: string) => {
  const [isConnected, setIsConnected] = useState(true); // Simulated connection
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);

  // Simulate WebSocket connection for demo purposes
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate connection status changes
      setIsConnected(Math.random() > 0.1); // 90% uptime simulation
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const sendMessage = useCallback((message: WebSocketMessage) => {
    // In a real implementation, this would send via WebSocket
    console.log('Sending message:', message);
    
    // Simulate receiving the message back for demo
    setTimeout(() => {
      setLastMessage(message);
    }, 100);
  }, []);

  return {
    isConnected,
    lastMessage,
    sendMessage
  };
};