import type { IAssignment } from '~/types/IAssignmet';

export interface IStateAssignments {
  items: IAssignment[];
  hasMore: boolean;
}
