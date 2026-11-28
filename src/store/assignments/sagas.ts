import { call, put } from 'redux-saga/effects';

import { downloadDriverAssignments } from '~/services/assignments';
import { setDriver } from '~/store/auth';
import { takeLatestWithFetchable } from '~/store/helpers';
import type { IDriverAssignments } from '~/types/IAssignmet';

import { fetchAssignments, setAssignments } from './slice';

function* fetchAssignmentsSaga() {
  const data: IDriverAssignments = yield call(downloadDriverAssignments);

  yield put(setDriver(data.driver));
  yield put(setAssignments(data.assignments));
}

export default [
  takeLatestWithFetchable(fetchAssignments, fetchAssignmentsSaga),
];
