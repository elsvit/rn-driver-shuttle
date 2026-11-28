import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IDriver } from '~/types/IAssignmet';
import type { ISessionUser } from '~/types/ILoginUser';

import type { IStateAuth } from './types';

const initialState: IStateAuth = {
  driver: null,
  session: null,
  onboardingCompleted: false,
};

export const authSlice = createSlice({
  name: EStateName.auth,
  initialState,
  reducers: {
    setDriver: (state, action: PayloadAction<IDriver>) => {
      state.driver = action.payload;
    },
    clearDriver: state => {
      state.driver = null;
    },
    setSession: (state, action: PayloadAction<ISessionUser>) => {
      state.session = action.payload;
    },
    clearSession: state => {
      state.session = null;
    },
    setOnboardingCompleted: (state, action: PayloadAction<boolean>) => {
      state.onboardingCompleted = action.payload;
    },
    hydrateAppSession: (
      state,
      action: PayloadAction<{
        onboardingCompleted: boolean;
        session: ISessionUser | null;
      }>,
    ) => {
      state.onboardingCompleted = action.payload.onboardingCompleted;
      state.session = action.payload.session;
    },
  },
});

export const {
  setDriver,
  clearDriver,
  setSession,
  clearSession,
  setOnboardingCompleted,
  hydrateAppSession,
} = authSlice.actions;
