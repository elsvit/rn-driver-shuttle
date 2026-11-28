import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { EStateName } from '~/store/enums';
import {
  EAssignmentStatus,
  type IAssignment,
  type IAssignmentStopHistory,
} from '~/types/IAssignmet';

import type { IStateAssignments } from './types';

const initialState: IStateAssignments = {
  items: [],
  hasMore: false,
};

const withoutDuplicates = (current: IAssignment[], next: IAssignment[]) => {
  const known = new Set(current.map(item => item.id));

  return [...current, ...next.filter(item => !known.has(item.id))];
};

const keepLocalStatus = (incoming: IAssignment[], current: IAssignment[]) => {
  const local = new Map(current.map(item => [item.id, item]));

  return incoming.map(item => {
    const previous = local.get(item.id);

    if (!previous) {
      return item;
    }

    const keepHistory = previous.statusHistory.length > 0;

    if (previous.status === item.status && !keepHistory) {
      return item;
    }

    return {
      ...item,
      status: previous.status,
      statusHistory: keepHistory ? previous.statusHistory : item.statusHistory,
    };
  });
};

export const assignmentsSlice = createSlice({
  name: EStateName.assignments,
  initialState,
  reducers: {
    fetchAssignments: (state, _action: PayloadAction<{ offset: number }>) =>
      state,
    setAssignmentsPage: (
      state,
      action: PayloadAction<{
        items: IAssignment[];
        offset: number;
        hasMore: boolean;
      }>,
    ) => {
      const previous = state.items;
      const nextItems =
        action.payload.offset === 0
          ? action.payload.items
          : withoutDuplicates(previous, action.payload.items);

      state.items = keepLocalStatus(nextItems, previous);
      state.hasMore = action.payload.hasMore;
    },
    updateAssignmentStatus: (
      state,
      action: PayloadAction<{ id: string; status: EAssignmentStatus }>,
    ) => {
      const assignment = state.items.find(
        item => item.id === action.payload.id,
      );

      if (
        !assignment ||
        assignment.status === EAssignmentStatus.Completed ||
        assignment.status === action.payload.status
      ) {
        return;
      }

      assignment.status = action.payload.status;
    },
    setAssignmentStopHistory: (
      state,
      action: PayloadAction<{
        id: string;
        statusHistory: IAssignmentStopHistory[];
      }>,
    ) => {
      const assignment = state.items.find(
        item => item.id === action.payload.id,
      );

      if (!assignment) {
        return;
      }

      assignment.statusHistory = action.payload.statusHistory;
    },
    clearAssignments: state => {
      state.items = [];
      state.hasMore = false;
    },
  },
});

export const {
  fetchAssignments,
  setAssignmentsPage,
  updateAssignmentStatus,
  setAssignmentStopHistory,
  clearAssignments,
} = assignmentsSlice.actions;
