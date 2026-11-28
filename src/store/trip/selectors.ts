import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';

export const selectTrip = (state: IState) => state[EStateName.trip].trip;
