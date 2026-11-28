import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectInboxMessages = (state: IState) =>
  state[EStateName.inbox].items;

export const selectUnreadMessageCount = (state: IState) =>
  state[EStateName.inbox]?.items.filter(message => message.unread).length ?? 0;
