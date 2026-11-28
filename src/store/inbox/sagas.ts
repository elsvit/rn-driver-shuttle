import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import { downloadInboxMessages } from '~/services/inbox';
import { takeLatestWithFetchable } from '~/store/helpers';
import type { IInboxMessage } from '~/types/IInboxMessage';

import { fetchInbox, setInboxMessages } from './slice';

function* fetchInboxSaga(
  action: PayloadAction<{ markRead?: boolean } | undefined>,
) {
  const messages: IInboxMessage[] = yield call(downloadInboxMessages);

  yield put(
    setInboxMessages({
      messages,
      markRead: action.payload?.markRead,
    }),
  );
}

export default [takeLatestWithFetchable(fetchInbox, fetchInboxSaga)];
