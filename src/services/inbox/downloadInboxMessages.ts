import { DOWNLOAD_INBOX } from '~/constants/settings';
import messages from '~/data/messages.json';
import type { IInboxMessage } from '~/types/IInboxMessage';

export type InboxPage = {
  messages: IInboxMessage[];
  hasMore: boolean;
};

type DownloadInboxOptions = {
  offset: number;
  limit?: number;
};

const toMessage = (message: IInboxMessage): IInboxMessage => {
  if (
    typeof message.id !== 'string' ||
    typeof message.userId !== 'string' ||
    typeof message.userName !== 'string' ||
    typeof message.avatarUrl !== 'string' ||
    typeof message.title !== 'string' ||
    typeof message.body !== 'string' ||
    typeof message.time !== 'string' ||
    typeof message.unread !== 'boolean' ||
    (message.isUrgent !== undefined && typeof message.isUrgent !== 'boolean')
  ) {
    throw new Error('Inbox message is invalid');
  }

  return {
    id: message.id,
    userId: message.userId,
    userName: message.userName,
    avatarUrl: message.avatarUrl,
    title: message.title,
    body: message.body,
    time: message.time,
    unread: message.unread,
    ...(message.isUrgent ? { isUrgent: true } : {}),
  };
};

export const downloadInboxMessages = ({
  offset,
  limit = DOWNLOAD_INBOX,
}: DownloadInboxOptions): InboxPage => {
  if (!Array.isArray(messages)) {
    throw new Error('Inbox messages are unavailable');
  }

  const sorted = [...messages].sort((left, right) =>
    right.time.localeCompare(left.time),
  );
  const page = sorted
    .slice(offset, offset + limit)
    .map(message => toMessage(message));

  return {
    messages: page,
    hasMore: offset + page.length < sorted.length,
  };
};
