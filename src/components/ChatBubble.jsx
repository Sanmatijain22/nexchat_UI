import React from 'react';

const ChatBubble = ({ message, isSentByMe, onReply }) => {
  return (
    <div className={`bubble-wrapper ${isSentByMe ? 'sent' : 'received'} animate-slide-in`}>
      <div className="bubble-content">
        {!isSentByMe && (
          <div className="sender-name">
            {message.senderName || 'System Uplink'}
          </div>
        )}
        <div className="bubble-text">
          {message.text}
        </div>
        <div className="bubble-footer">
          <button 
            className="decode-btn"
            onClick={() => onReply(message)}
          >
            DECODE REPLY
          </button>
          <div className="bubble-meta">
            {message.timestamp}
            {isSentByMe && (
              <span className={`status-icon ${message.status === 'read' ? 'read' : ''}`}>
                {message.status === 'read' ? '●' : '○'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
