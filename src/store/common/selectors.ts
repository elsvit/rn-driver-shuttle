import { ECommonActions } from '~/store/common/types';
import { EStateName } from '~/store/enums';
import type { IState } from '~/store/types';
import type { IError } from '~/types/IError';

export const selectActionLoading =
  (actionType: string) =>
  (state: IState): boolean =>
    state[EStateName.common][ECommonActions.LOADING][actionType] === true;

export const selectActionError =
  (actionType: string) =>
  (state: IState): IError | undefined =>
    state[EStateName.common][ECommonActions.ERROR][actionType];
