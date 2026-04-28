import React, { useRef, useEffect, useState } from 'react';
import ChatBubble from './ChatBubble';
import MessageInput from './MessageInput';
import UserAvatar from './UserAvatar';
import ThreadedReply from './ThreadedReply';
import '../styles/chat.css';

const ChatWindow = ({ room, messages, currentUser, onSendMessage, isTyping }) => {
  const [replyingTo, setReplyingTo] = useState(null);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!room) {
    return (
      <div className="chat-area" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Select a conversation to start chatting</p>
      </div>
    );
  }

  const handleSendMessage = (text) => {
    onSendMessage(text, replyingTo);
    setReplyingTo(null);
  };

  return (
    <div className="chat-area">
      {/* Header */}
      <header className="chat-header">
        <div className="chat-header-left">
          <div style={{ position: 'relative', flex: 0.6, maxWidth: '400px' }}>
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="auth-input" /* Reusing style for consistency */
              style={{ paddingLeft: '36px', height: '36px' }}
            />
          </div>
        </div>

        <div className="chat-header-right">
          <span className="header-icon">🔔</span>
          <span className="header-icon">⚙️</span>
          <span className="header-icon">❓</span>
          <div className="header-divider"></div>
          <UserAvatar user={{ name: room.name, online: true }} size={32} showBadge={true} />
        </div>
      </header>

      <div className="chat-title-section">
        <h1 className="chat-title">{room.name}</h1>
        <p className="chat-subtitle">Secure end-to-end encrypted channel active.</p>
      </div>

      {/* Messages */}
      <div className="messages-container" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id}>
            <ChatBubble 
              message={msg} 
              isSentByMe={msg.senderId === currentUser.id} 
              onReply={setReplyingTo}
            />
            {msg.replies && msg.replies.map(reply => (
              <ThreadedReply key={reply.id} parentMessage={msg} reply={reply} />
            ))}
          </div>
        ))}

        {isTyping && (
          <div className="typing-wrapper">
            <div className="typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </div>
        )}
      </div>

      {/* Reply Preview */}
      {replyingTo && (
        <div className="reply-preview">
          <div className="reply-info">
            <span className="reply-label">Replying to:</span>
            <span className="reply-text">{replyingTo.text.substring(0, 50)}...</span>
          </div>
          <button 
            className="close-reply"
            onClick={() => setReplyingTo(null)}
          >
            ✕
          </button>
        </div>
      )}

      {/* Input */}
      <MessageInput 
        onSendMessage={handleSendMessage} 
        onTyping={() => {}} // Hook this up later
      />
    </div>
  );
};

export default ChatWindow;
