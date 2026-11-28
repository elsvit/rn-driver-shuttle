import type { IDriver } from '~/types/IAssignmet';
import type { ISessionUser } from '~/types/ILoginUser';

export interface IStateAuth {
  driver: IDriver | null;
  session: ISessionUser | null;
  onboardingCompleted: boolean;
}
