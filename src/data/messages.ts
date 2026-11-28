export type InboxMessage = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
};

export const inboxMessages: InboxMessage[] = [
  {
    id: 'msg-1',
    title: 'Dispatch',
    body: 'Your first shuttle tomorrow starts at 05:20 from Central Bus Station.',
    time: '18:00',
    unread: true,
  },
  {
    id: 'msg-2',
    title: 'Northfield Manufacturing',
    body: 'Gate 2 will be open from 06:00.',
    time: '17:40',
    unread: true,
  },
];

export const unreadMessageCount = inboxMessages.filter(
  message => message.unread,
).length;
