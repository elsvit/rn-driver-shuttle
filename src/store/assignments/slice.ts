import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import type { IAssignment } from '~/types/IAssignmet';

import type { IStateAssignments } from './types';

const initialState: IStateAssignments = {
  items: [],
};

export const assignmentsSlice = createSlice({
  name: EStateName.assignments,
  initialState,
  reducers: {
    fetchAssignments: state => state,
    setAssignments: (state, action: PayloadAction<IAssignment[]>) => {
      state.items = action.payload;
    },
    clearAssignments: state => {
      state.items = [];
    },
  },
});

export const { fetchAssignments, setAssignments, clearAssignments } =
  assignmentsSlice.actions;
