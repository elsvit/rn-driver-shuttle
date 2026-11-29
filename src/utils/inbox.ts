import type { IInboxMessage } from '~/types/IInboxMessage';

import { dateKey, formatDateTitle } from './assignments';

export type InboxDateSection = {
  title: string;
  date: string;
  isToday: boolean;
  isTomorrow: boolean;
  data: IInboxMessage[];
};

export const groupMessagesByDate = (
  messages: IInboxMessage[],
): InboxDateSection[] => {
  const groups = new Map<string, IInboxMessage[]>();
  const today = dateKey();

  [...messages]
    .sort((left, right) => right.time.localeCompare(left.time))
    .forEach(message => {
      const date = message.time.slice(0, 10);
      const items = groups.get(date) ?? [];
      items.push(message);
      groups.set(date, items);
    });

  const tomorrow = dateKey(1);

  return [...groups.entries()].map(([date, data]) => ({
    title: formatDateTitle(date),
    date,
    isToday: date === today,
    isTomorrow: date === tomorrow,
    data,
  }));
};
