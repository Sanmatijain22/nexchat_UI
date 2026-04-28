export const USE_MOCK = true;

export const MOCK_USERS = [
  { id: 'u1', name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?u=u1', online: true },
  { id: 'u2', name: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?u=u2', online: true },
  { id: 'u3', name: 'Jordan Smith', avatar: 'https://i.pravatar.cc/150?u=u3', online: false },
  { id: 'u4', name: 'Mila Kunis', avatar: 'https://i.pravatar.cc/150?u=u4', online: true },
  { id: 'u5', name: 'Chris Evans', avatar: 'https://i.pravatar.cc/150?u=u5', online: false },
];

export const MOCK_ROOMS = [
  {
    id: 'r1',
    name: 'General Discussion',
    lastMessage: 'Hey, did you see the new update?',
    timestamp: '10:30 AM',
    unreadCount: 2,
    users: ['u1', 'u2', 'u3'],
  },
  {
    id: 'r2',
    name: 'Project Alpha',
    lastMessage: 'The design looks great!',
    timestamp: 'Yesterday',
    unreadCount: 0,
    users: ['u1', 'u4', 'u5'],
  },
];

export const MOCK_MESSAGES = {
  r1: [
    { id: 'm1', senderId: 'u1', text: 'Hello everyone!', timestamp: '10:00 AM', type: 'MESSAGE', status: 'read' },
    { id: 'm2', senderId: 'u2', text: 'Hi Alex!', timestamp: '10:05 AM', type: 'MESSAGE', status: 'read' },
    { id: 'm3', senderId: 'u1', text: 'Did you see the new dashboard?', timestamp: '10:10 AM', type: 'MESSAGE', status: 'read' },
    { id: 'm4', senderId: 'u3', text: 'Yeah, it looks clean.', timestamp: '10:15 AM', type: 'MESSAGE', status: 'read' },
    { id: 'm5', senderId: 'u1', text: 'I love the dark mode.', timestamp: '10:20 AM', type: 'MESSAGE', status: 'received' },
    { id: 'm6', senderId: 'u2', text: 'Me too!', timestamp: '10:25 AM', type: 'MESSAGE', status: 'sent' },
  ],
  r2: [
    { id: 'm1', senderId: 'u1', text: 'Alpha project update?', timestamp: '9:00 AM', type: 'MESSAGE', status: 'read' },
    { id: 'm2', senderId: 'u4', text: 'We are on track.', timestamp: '9:30 AM', type: 'MESSAGE', status: 'read' },
  ]
};
