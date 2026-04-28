import React, { useState, useReducer, useEffect } from 'react';

import ChatWindow from '../components/ChatWindow';
import { MOCK_ROOMS, MOCK_MESSAGES, USE_MOCK } from '../mock/data';
import { useAuth } from '../hooks/useAuth';
import useWebSocket from '../hooks/useWebSocket';

// Reducer for messages state
const messagesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_MESSAGES':
      return { ...state, [action.roomId]: action.messages };
    case 'ADD_MESSAGE':
      const roomMessages = state[action.roomId] || [];
      return { ...state, [action.roomId]: [...roomMessages, action.message] };
    case 'UPDATE_STATUS':
      return {
        ...state,
        [action.roomId]: state[action.roomId].map(m => 
          m.id === action.messageId ? { ...m, status: action.status } : m
        )
      };
    default:
      return state;
  }
};

const ChatPage = () => {
  const { user } = useAuth();
  const [activeRoomId, setActiveRoomId] = useState(MOCK_ROOMS[0]?.id);
  const [messages, dispatch] = useReducer(messagesReducer, MOCK_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState(null);

  const activeRoom = MOCK_ROOMS.find(r => r.id === activeRoomId);

  // WebSocket Integration
  const { sendMessage, sendTyping } = useWebSocket({
    onMessage: (data) => {
      if (USE_MOCK) return; // Ignore WS in mock mode if needed
      dispatch({ type: 'ADD_MESSAGE', roomId: data.roomId, message: data });
    },
    onTyping: (data) => {
      if (data.roomId === activeRoomId && data.senderId !== user.id) {
        setIsTyping(true);
        if (typingTimeout) clearTimeout(typingTimeout);
        setTypingTimeout(setTimeout(() => setIsTyping(false), 2000));
      }
    }
  });

  const handleSendMessage = (text, replyingTo = null) => {
    const newMessage = {
      id: `m${Date.now()}`,
      senderId: user.id,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'MESSAGE'
    };

    if (replyingTo) {
      // For simplicity, we'll just add the reply to the parent message's replies array
      // In a real app, this would be handled by the backend
      dispatch({ 
        type: 'SET_MESSAGES', 
        roomId: activeRoomId, 
        messages: messages[activeRoomId].map(m => 
          m.id === replyingTo.id ? { ...m, replies: [...(m.replies || []), newMessage] } : m
        )
      });
    } else {
      dispatch({ type: 'ADD_MESSAGE', roomId: activeRoomId, message: newMessage });
    }

    if (!USE_MOCK) {
      sendMessage({ roomId: activeRoomId, senderId: user.id, text, timestamp: newMessage.timestamp, replyToId: replyingTo?.id });
    } else {
      // Mock echo for testing
      setTimeout(() => {
        const reply = {
          id: `m${Date.now() + 1}`,
          senderId: 'u2',
          text: `Echo: ${text}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'received',
          type: 'MESSAGE'
        };
        dispatch({ type: 'ADD_MESSAGE', roomId: activeRoomId, message: reply });
      }, 1000);
    }
  };

  return (
    <div className="main">
      <ChatWindow 
        room={activeRoom} 
        messages={messages[activeRoomId] || []} 
        currentUser={user}
        onSendMessage={handleSendMessage}
        isTyping={isTyping}
      />
    </div>
  );
};


export default ChatPage;
