import type { IInboxMessage } from '~/types/IInboxMessage';

export interface IStateInbox {
  items: IInboxMessage[];
  hasMore: boolean;
}
