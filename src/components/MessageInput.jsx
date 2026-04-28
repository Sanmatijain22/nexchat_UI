import React, { useState, useRef, useEffect } from 'react';
import data from '@emoji-mart/data';
import Picker from '@emoji-mart/react';

const MessageInput = ({ onSendMessage, onTyping }) => {
  const [text, setText] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    onTyping();
  };

  const handleSend = () => {
    if (text.trim()) {
      onSendMessage(text);
      setText('');
      setShowEmoji(false);
    }
  };

  const addEmoji = (emoji) => {
    setText(text + emoji.native);
  };

  return (
    <div className="input-container">
      {showEmoji && (
        <div className="emoji-picker-wrapper">
          <Picker data={data} onEmojiSelect={addEmoji} theme="dark" />
        </div>
      )}
      
      <div className="input-bar">
        <button 
          className="icon-btn"
          onClick={() => setShowEmoji(!showEmoji)}
        >
          😊
        </button>
        
        <textarea
          ref={textareaRef}
          className="message-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="INITIALIZE TRANSMISSION..."
          rows={1}
        />
        
        <button className="icon-btn">
          📎
        </button>

        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!text.trim()}
        >
          SEND
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
