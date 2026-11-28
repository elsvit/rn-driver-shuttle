import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectAssignments = (state: IState) =>
  state[EStateName.assignments].items;
