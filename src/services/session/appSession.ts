import AsyncStorage from '@react-native-async-storage/async-storage';

import { avatarForSession } from '~/services/auth';
import type { ISessionUser } from '~/types/ILoginUser';

const ONBOARDING_KEY = 'rn-driver-shuttle.onboardingCompleted';
const SESSION_KEY = 'rn-driver-shuttle.session';

export type AppSession = {
  onboardingCompleted: boolean;
  session: ISessionUser | null;
};

const parseSession = (value: string | null): ISessionUser | null => {
  if (!value) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(value);

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !('id' in parsed) ||
      typeof parsed.id !== 'string'
    ) {
      return null;
    }

    const session = parsed as ISessionUser;

    return {
      ...session,
      avatarUrl: avatarForSession(session),
    };
  } catch {
    return null;
  }
};

export const readAppSession = async (): Promise<AppSession> => {
  const [onboarding, session] = await AsyncStorage.multiGet([
    ONBOARDING_KEY,
    SESSION_KEY,
  ]);

  return {
    onboardingCompleted: onboarding[1] === 'true',
    session: parseSession(session[1]),
  };
};

export const saveOnboardingCompleted = () =>
  AsyncStorage.setItem(ONBOARDING_KEY, 'true');

export const saveSession = (session: ISessionUser) =>
  AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));

export const clearStoredSession = () => AsyncStorage.removeItem(SESSION_KEY);
