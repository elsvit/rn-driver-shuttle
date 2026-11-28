import type { IStateAssignments } from './assignments/types';
import type { IStateAuth } from './auth/types';
import type { IStateCommon } from './common/types';
import type { EStateName } from './enums';
import type { IStateInbox } from './inbox/types';
import type { IStateTrip } from './trip/types';

export interface IState {
  [EStateName.common]: IStateCommon;
  [EStateName.auth]: IStateAuth;
  [EStateName.assignments]: IStateAssignments;
  [EStateName.trip]: IStateTrip;
  [EStateName.inbox]: IStateInbox;
}
