import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { createSagaMiddleware } from 'redux-saga';
import { all } from 'redux-saga/effects';

import { assignmentsSlice } from './assignments';
import assignmentsSagas from './assignments/sagas';
import { authSlice } from './auth';
import { commonSlice } from './common';
import { EStateName } from './enums';
import type { IState } from './types';

function* rootSaga() {
  yield all(assignmentsSagas);
}

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: combineReducers({
    [EStateName.common]: commonSlice.reducer,
    [EStateName.auth]: authSlice.reducer,
    [EStateName.assignments]: assignmentsSlice.reducer,
  }),
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
  devTools: __DEV__,
});

sagaMiddleware.run(rootSaga);

export type RootStateT = IState;
export type AppDispatch = typeof store.dispatch;
