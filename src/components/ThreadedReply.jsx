import React from 'react';

const ThreadedReply = ({ parentMessage, reply }) => {
  return (
    <div className="threaded-reply">
      <div className="reply-parent-ref">
        Replying to: {parentMessage.text.substring(0, 30)}...
      </div>
      <div className="reply-bubble">
        {reply.text}
      </div>
    </div>
  );
};

export default ThreadedReply;
