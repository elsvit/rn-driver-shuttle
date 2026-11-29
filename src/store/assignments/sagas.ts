import type { PayloadAction } from '@reduxjs/toolkit';
import { call, delay, put } from 'redux-saga/effects';

import { DOWNLOAD_ASSIGNMENTS } from '~/constants/settings';
import {
  type AssignmentsPage,
  downloadDriverAssignments,
} from '~/services/assignments';
import { setDriver } from '~/store/auth';
import { takeLatestWithFetchable } from '~/store/helpers';

import { fetchAssignments, setAssignmentsPage } from './slice';

const LOAD_MORE_DELAY_MS = 600;

function* fetchAssignmentsSaga(action: PayloadAction<{ offset: number }>) {
  const offset = action.payload.offset;

  if (offset > 0) {
    yield delay(LOAD_MORE_DELAY_MS);
  }

  const data: AssignmentsPage = yield call(downloadDriverAssignments, {
    offset,
    limit: DOWNLOAD_ASSIGNMENTS,
  });

  if (offset === 0) {
    yield put(setDriver(data.driver));
  }

  yield put(
    setAssignmentsPage({
      items: data.assignments,
      offset,
      hasMore: data.hasMore,
    }),
  );
}

export default [
  takeLatestWithFetchable(fetchAssignments, fetchAssignmentsSaga),
];
