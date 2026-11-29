import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IAssignment } from '~/types/IAssignmet';
import { ETripStopStatus, type ITripStop } from '~/types/ITrip';
import { clockNow, tripFromAssignment } from '~/utils/trip';

import type { IStateTrip } from './types';

const initialState: IStateTrip = {
  trip: null,
};

const markUnknownPreviousDone = (stops: ITripStop[], index: number) => {
  for (const previous of stops.slice(0, index)) {
    if (previous.status === ETripStopStatus.Pending) {
      previous.status = ETripStopStatus.Done;
    }
  }
};

export const tripSlice = createSlice({
  name: EStateName.trip,
  initialState,
  reducers: {
    startTrip: (state, action: PayloadAction<IAssignment>) => {
      state.trip = tripFromAssignment(action.payload);
    },
    markTripStarted: state => {
      if (state.trip) {
        state.trip.started = true;
      }
    },
    markTripArrived: state => {
      if (state.trip) {
        state.trip.started = true;
        state.trip.arrived = true;
      }
    },
    pressStopArrived: (state, action: PayloadAction<string>) => {
      const stops = state.trip?.stops ?? [];
      const index = stops.findIndex(stop => stop.id === action.payload);
      const stop = index >= 0 ? stops[index] : undefined;
      const isLast = index === stops.length - 1;

      if (
        !state.trip?.started ||
        !stop ||
        stop.arrivedAt ||
        stop.status === ETripStopStatus.Skipped ||
        stop.status === ETripStopStatus.Done
      ) {
        return;
      }

      stop.arrivedAt = clockNow();

      if (index === 0) {
        state.trip.arrived = true;
      }

      if (isLast) {
        stop.status = ETripStopStatus.Done;
      }
    },
    pressStopDeparted: (state, action: PayloadAction<string>) => {
      const stops = state.trip?.stops ?? [];
      const index = stops.findIndex(stop => stop.id === action.payload);
      const stop = index >= 0 ? stops[index] : undefined;
      const isLast = index === stops.length - 1;

      if (
        !state.trip?.started ||
        !stop ||
        !stop.arrivedAt ||
        stop.departedAt ||
        isLast ||
        stop.status === ETripStopStatus.Skipped
      ) {
        return;
      }

      stop.departedAt = clockNow();
      stop.status = ETripStopStatus.Done;
      state.trip.donePressed = true;
    },
    pressStopDone: (state, action: PayloadAction<string>) => {
      const stops = state.trip?.stops ?? [];
      const index = stops.findIndex(stop => stop.id === action.payload);
      const stop = index >= 0 ? stops[index] : undefined;

      if (
        !state.trip?.started ||
        !stop ||
        stop.status === ETripStopStatus.Skipped
      ) {
        return;
      }

      state.trip.donePressed = true;

      markUnknownPreviousDone(stops, index);

      stop.status =
        stop.status === ETripStopStatus.Done
          ? ETripStopStatus.DoneOpen
          : ETripStopStatus.Done;
    },
    pressStopSkip: (state, action: PayloadAction<string>) => {
      const stops = state.trip?.stops ?? [];
      const index = stops.findIndex(stop => stop.id === action.payload);
      const stop = index >= 0 ? stops[index] : undefined;

      if (
        !state.trip?.started ||
        !stop ||
        index === 0 ||
        index === stops.length - 1 ||
        stop.status === ETripStopStatus.Done
      ) {
        return;
      }

      stop.status =
        stop.status === ETripStopStatus.Skipped
          ? ETripStopStatus.Pending
          : ETripStopStatus.Skipped;
      markUnknownPreviousDone(stops, index);
    },
    endTrip: state => {
      if (!state.trip) {
        return;
      }

      for (const stop of state.trip.stops) {
        if (stop.status !== ETripStopStatus.Skipped) {
          stop.status = ETripStopStatus.Done;
        }
      }
    },
    clearTrip: state => {
      state.trip = null;
    },
  },
});

export const {
  startTrip,
  markTripStarted,
  markTripArrived,
  pressStopArrived,
  pressStopDeparted,
  pressStopDone,
  pressStopSkip,
  endTrip,
  clearTrip,
} = tripSlice.actions;
