import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  type Middleware,
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import hardSet from 'redux-persist/lib/stateReconciler/hardSet';
import { createSagaMiddleware } from 'redux-saga';
import { all } from 'redux-saga/effects';

import { EAssignmentStatus } from '~/types/IAssignmet';
import { stopHistoryFromTrip } from '~/utils/trip';

import {
  assignmentsSlice,
  setAssignmentStopHistory,
  updateAssignmentStatus,
} from './assignments';
import assignmentsSagas from './assignments/sagas';
import type { IStateAssignments } from './assignments/types';
import { authSlice } from './auth';
import { commonSlice } from './common';
import { EStateName } from './enums';
import { inboxSlice } from './inbox';
import inboxSagas from './inbox/sagas';
import type { IStateInbox } from './inbox/types';
import {
  endTrip,
  pressStopArrived,
  pressStopDeparted,
  pressStopDone,
  pressStopSkip,
  startTrip,
  tripSlice,
} from './trip';
import type { IStateTrip } from './trip/types';
import type { IState } from './types';

function* rootSaga() {
  yield all([...assignmentsSagas, ...inboxSagas]);
}

const STOP_HISTORY_ACTIONS = new Set<string>([
  startTrip.type,
  pressStopArrived.type,
  pressStopDeparted.type,
  pressStopDone.type,
  pressStopSkip.type,
  endTrip.type,
]);

const syncAssignmentStopHistory: Middleware<unknown, IState> =
  storeApi => next => action => {
    const result = next(action);

    if (
      typeof action === 'object' &&
      action !== null &&
      'type' in action &&
      STOP_HISTORY_ACTIONS.has(String(action.type))
    ) {
      const trip = storeApi.getState()[EStateName.trip].trip;

      if (trip) {
        storeApi.dispatch(
          setAssignmentStopHistory({
            id: trip.assignmentId,
            statusHistory: stopHistoryFromTrip(trip),
          }),
        );

        if (
          String(action.type) === pressStopArrived.type &&
          trip.arrived &&
          'payload' in action &&
          action.payload === trip.stops[0]?.id
        ) {
          storeApi.dispatch(
            updateAssignmentStatus({
              id: trip.assignmentId,
              status: EAssignmentStatus.ArrivedAtPickup,
            }),
          );
        }

        if (
          String(action.type) === pressStopDeparted.type &&
          trip.donePressed
        ) {
          storeApi.dispatch(
            updateAssignmentStatus({
              id: trip.assignmentId,
              status: EAssignmentStatus.InProgress,
            }),
          );
        }
      }
    }

    return result;
  };

const sagaMiddleware = createSagaMiddleware();

const persistedAssignmentsReducer = persistReducer<IStateAssignments>(
  {
    key: 'rn-driver-shuttle-assignments',
    storage: AsyncStorage,
    stateReconciler: hardSet,
  },
  assignmentsSlice.reducer,
);

const persistedInboxReducer = persistReducer<IStateInbox>(
  {
    key: 'rn-driver-shuttle-inbox',
    storage: AsyncStorage,
    stateReconciler: hardSet,
  },
  inboxSlice.reducer,
);

const persistedTripReducer = persistReducer<IStateTrip>(
  {
    key: 'rn-driver-shuttle-trip',
    storage: AsyncStorage,
    stateReconciler: hardSet,
  },
  tripSlice.reducer,
);

export const store = configureStore({
  reducer: combineReducers({
    [EStateName.common]: commonSlice.reducer,
    [EStateName.auth]: authSlice.reducer,
    [EStateName.assignments]: persistedAssignmentsReducer,
    [EStateName.trip]: persistedTripReducer,
    [EStateName.inbox]: persistedInboxReducer,
  }),
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(syncAssignmentStopHistory, sagaMiddleware),
  devTools: __DEV__,
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);

export type RootStateT = IState;
export type AppDispatch = typeof store.dispatch;
