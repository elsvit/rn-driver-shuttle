import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectDriver = (state: IState) => state[EStateName.auth].driver;

export const selectSession = (state: IState) => state[EStateName.auth].session;

export const selectOnboardingCompleted = (state: IState) =>
  state[EStateName.auth].onboardingCompleted;
