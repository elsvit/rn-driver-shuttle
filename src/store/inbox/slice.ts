import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IInboxMessage } from '~/types/IInboxMessage';

import type { IStateInbox } from './types';

const initialState: IStateInbox = {
  items: [],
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
      _action: PayloadAction<{ markRead?: boolean } | undefined>,
    ) => state,
    setInboxMessages: (
      state,
      action: PayloadAction<{ messages: IInboxMessage[]; markRead?: boolean }>,
    ) => {
      const messages = keepReadMessages(action.payload.messages, state.items);

      state.items = action.payload.markRead
        ? messages.map(message => ({ ...message, unread: false }))
        : messages;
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
