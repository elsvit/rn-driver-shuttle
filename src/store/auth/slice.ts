import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IDriver } from '~/types/IAssignmet';

import type { IStateAuth } from './types';

const initialState: IStateAuth = {
  driver: null,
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
  },
});

export const { setDriver, clearDriver } = authSlice.actions;
