import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IInboxMessage } from '~/types/IInboxMessage';

import type { IStateInbox } from './types';

const initialState: IStateInbox = {
  items: [],
  hasMore: false,
};

const keepReadMessages = (
  incoming: IInboxMessage[],
  current: IInboxMessage[],
) => {
  const readIds = new Set(
    current.filter(message => !message.unread).map(message => message.id),
  );

  return incoming.map(message =>
    readIds.has(message.id) ? { ...message, unread: false } : message,
  );
};

export const inboxSlice = createSlice({
  name: EStateName.inbox,
  initialState,
  reducers: {
    fetchInbox: (
      state,
      _action: PayloadAction<
        { offset: number; markRead?: boolean } | undefined
      >,
    ) => state,
    setInboxMessages: (
      state,
      action: PayloadAction<{
        messages: IInboxMessage[];
        offset: number;
        hasMore: boolean;
        markRead?: boolean;
      }>,
    ) => {
      const kept = keepReadMessages(action.payload.messages, state.items);
      const messages = action.payload.markRead
        ? kept.map(message => ({ ...message, unread: false }))
        : kept;

      if (action.payload.offset === 0) {
        const pageIds = new Set(messages.map(message => message.id));
        const loadedMore = state.items.length > messages.length;
        const rest = loadedMore
          ? state.items.filter(message => !pageIds.has(message.id))
          : [];

        state.items = [...messages, ...rest];

        if (!loadedMore) {
          state.hasMore = action.payload.hasMore;
        }

        return;
      }

      const known = new Set(state.items.map(message => message.id));

      state.items = [
        ...state.items,
        ...messages.filter(message => !known.has(message.id)),
      ];
      state.hasMore = action.payload.hasMore;
    },
    markMessageRead: (state, action: PayloadAction<string>) => {
      const message = state.items.find(item => item.id === action.payload);

      if (message) {
        message.unread = false;
      }
    },
    markInboxRead: state => {
      for (const message of state.items) {
        message.unread = false;
      }
    },
    clearInbox: state => {
      state.items = [];
      state.hasMore = false;
    },
  },
});

export const {
  fetchInbox,
  setInboxMessages,
  markMessageRead,
  markInboxRead,
  clearInbox,
} = inboxSlice.actions;
