import React from 'react';
import OnlineBadge from './OnlineBadge';

const UserAvatar = ({ user, size = 48, showBadge = false }) => {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {user.avatar ? (
        <img
          src={user.avatar}
          alt={user.name}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover'
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: size / 2.5
          }}
        >
          {getInitials(user.name)}
        </div>
      )}
      {showBadge && <OnlineBadge online={user.online} />}
    </div>
  );
};

export default UserAvatar;
