import type { IError } from '~/types/IError';

export enum ECommonActions {
  LOADING = 'LOADING',
  LOADED = 'LOADED',
  ERROR = 'ERROR',
  RESET = 'RESET',
  RESET_ALL = 'RESET_ALL',
}

export type ActionApiT = { type: string };

export interface IActionTypePayload {
  actionType: string;
}

export interface IErrorPayload {
  actionType: string;
  error?: IError;
  message?: string;
}

type ActionRecord<T> = Record<string, T | undefined>;

export interface IStateCommon {
  [ECommonActions.LOADING]: ActionRecord<boolean>;
  [ECommonActions.LOADED]: ActionRecord<boolean>;
  [ECommonActions.ERROR]: ActionRecord<IError>;
}
