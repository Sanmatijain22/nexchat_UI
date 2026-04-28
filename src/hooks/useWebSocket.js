import { useEffect, useRef, useCallback } from 'react';
import socket from '../utils/socket';

/**
 * Custom hook for WebSocket management.
 * @param {Object} handlers - Callbacks for different event types.
 */
const useWebSocket = ({ onMessage, onTyping, onReadReceipt, onConnect, onDisconnect }) => {
  const handlersRef = useRef({ onMessage, onTyping, onReadReceipt, onConnect, onDisconnect });

  // Update handlers ref when they change to avoid re-subscription
  useEffect(() => {
    handlersRef.current = { onMessage, onTyping, onReadReceipt, onConnect, onDisconnect };
  }, [onMessage, onTyping, onReadReceipt, onConnect, onDisconnect]);

  useEffect(() => {
    const handleEvent = (data) => {
      switch (data.type) {
        case 'MESSAGE':
          handlersRef.current.onMessage?.(data);
          break;
        case 'TYPING':
          handlersRef.current.onTyping?.(data);
          break;
        case 'READ_RECEIPT':
          handlersRef.current.onReadReceipt?.(data);
          break;
        case 'CONNECT':
          handlersRef.current.onConnect?.();
          break;
        case 'DISCONNECT':
          handlersRef.current.onDisconnect?.();
          break;
        default:
          break;
      }
    };

    socket.addListener(handleEvent);
    socket.connect();

    return () => {
      socket.removeListener(handleEvent);
    };
  }, []);

  const sendMessage = useCallback((data) => {
    socket.send({ type: 'MESSAGE', ...data });
  }, []);

  const sendTyping = useCallback((roomId, senderId) => {
    socket.send({ type: 'TYPING', roomId, senderId });
  }, []);

  return { sendMessage, sendTyping };
};

export default useWebSocket;
