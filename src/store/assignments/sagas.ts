import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import { DOWNLOAD_ASSIGNMENTS } from '~/constants/settings';
import {
  type AssignmentsPage,
  downloadDriverAssignments,
} from '~/services/assignments';
import { setDriver } from '~/store/auth';
import { takeLatestWithFetchable } from '~/store/helpers';

import { fetchAssignments, setAssignmentsPage } from './slice';

function* fetchAssignmentsSaga(action: PayloadAction<{ offset: number }>) {
  const offset = action.payload.offset;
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
