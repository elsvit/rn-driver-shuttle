import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectDriver = (state: IState) => state[EStateName.auth].driver;
