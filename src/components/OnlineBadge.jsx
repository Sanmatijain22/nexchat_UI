import React from 'react';

const OnlineBadge = ({ online }) => {
  if (!online) return null;
  
  return (
    <div 
      className="online-pulse"
      style={{
        width: '10px',
        height: '10px',
        backgroundColor: 'var(--online-color)',
        borderRadius: '50%',
        position: 'absolute',
        bottom: '2px',
        right: '2px',
        border: '2px solid var(--card-bg)'
      }}
    />
  );
};

export default OnlineBadge;
