import type { PayloadAction } from '@reduxjs/toolkit';
import { call, delay, put } from 'redux-saga/effects';

import { DOWNLOAD_INBOX } from '~/constants/settings';
import { type InboxPage, downloadInboxMessages } from '~/services/inbox';
import { takeLatestWithFetchable } from '~/store/helpers';

import { fetchInbox, setInboxMessages } from './slice';

const LOAD_MORE_DELAY_MS = 600;

function* fetchInboxSaga(
  action: PayloadAction<{ offset: number; markRead?: boolean } | undefined>,
) {
  const offset = action.payload?.offset ?? 0;

  if (offset > 0) {
    yield delay(LOAD_MORE_DELAY_MS);
  }

  const page: InboxPage = yield call(downloadInboxMessages, {
    offset,
    limit: DOWNLOAD_INBOX,
  });

  yield put(
    setInboxMessages({
      messages: page.messages,
      offset,
      hasMore: page.hasMore,
      markRead: action.payload?.markRead,
    }),
  );
}

export default [takeLatestWithFetchable(fetchInbox, fetchInboxSaga)];
