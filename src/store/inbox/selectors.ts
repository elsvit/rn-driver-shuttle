import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectInboxMessages = (state: IState) =>
  state[EStateName.inbox].items;

export const selectInboxHasMore = (state: IState) =>
  state[EStateName.inbox]?.hasMore ?? false;

export const selectUnreadMessageCount = (state: IState) =>
  state[EStateName.inbox]?.items.filter(message => message.unread).length ?? 0;

export const selectHasUnreadUrgentMessage = (state: IState) =>
  state[EStateName.inbox]?.items.some(
    message => message.unread && message.isUrgent,
  ) ?? false;
