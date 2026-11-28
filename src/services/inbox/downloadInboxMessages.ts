import messages from '~/data/messages.json';
import type { IInboxMessage } from '~/types/IInboxMessage';

const toMessage = (message: IInboxMessage): IInboxMessage => ({
  id: message.id,
  title: message.title,
  body: message.body,
  time: message.time,
  unread: message.unread,
});

export const downloadInboxMessages = (): IInboxMessage[] => {
  if (!Array.isArray(messages)) {
    throw new Error('Inbox messages are unavailable');
  }

  return messages.map(message => toMessage(message));
};
