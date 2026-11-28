import type { IStateAssignments } from './assignments/types';
import type { IStateAuth } from './auth/types';
import type { IStateCommon } from './common/types';
import type { EStateName } from './enums';

export interface IState {
  [EStateName.common]: IStateCommon;
  [EStateName.auth]: IStateAuth;
  [EStateName.assignments]: IStateAssignments;
}
