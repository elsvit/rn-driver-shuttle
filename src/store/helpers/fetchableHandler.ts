import type { PayloadAction } from '@reduxjs/toolkit';
import { type ForkEffect, call, put, takeLatest } from 'redux-saga/effects';

import {
  type ActionApiT,
  setError,
  setLoaded,
  setLoading,
} from '~/store/common';
import type { IError } from '~/types/IError';

type SagaWorker<Payload = undefined> = (
  action: PayloadAction<Payload>,
) => Generator;

const toError = (error: unknown): IError => {
  if (error instanceof Error) {
    return { code: 'unknown', message: error.message };
  }

  return { code: 'unknown', message: 'Something went wrong' };
};

export const takeLatestWithFetchable = <Payload = undefined>(
  actionType: ActionApiT,
  saga: SagaWorker<Payload>,
): ForkEffect =>
  takeLatest(
    actionType.type,
    function* fetchableSaga(action: PayloadAction<Payload>) {
      try {
        yield put(setLoading({ actionType: actionType.type }));
        yield call(saga, action);
        yield put(setLoaded({ actionType: actionType.type }));
      } catch (error) {
        yield put(
          setError({
            actionType: actionType.type,
            error: toError(error),
          }),
        );
      }
    },
  );
