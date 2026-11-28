import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectAssignments = (state: IState) =>
  state[EStateName.assignments].items;

export const selectAssignmentsHasMore = (state: IState) =>
  state[EStateName.assignments].hasMore;
