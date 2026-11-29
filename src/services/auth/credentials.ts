import driverAssignments from '~/data/driverAssignments.json';
import loginData from '~/data/login.json';
import type { IDriver } from '~/types/IAssignmet';
import type { ILoginUser, ISessionUser } from '~/types/ILoginUser';
import { isEmail } from '~/utils/check';

const users: ILoginUser[] = loginData.users;
const driver = driverAssignments.driver as IDriver;

const digits = (value: string) => value.replace(/\D/g, '');

const PASSWORD_RULE =
  'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a symbol.';

const hasValidPassword = (password: string) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /\d/.test(password) &&
  /[^A-Za-z0-9]/.test(password);

const findDriverByContact = (
  email: string | null | undefined,
  phone: string | null | undefined,
) => {
  const trimmedEmail = email?.trim().toLowerCase();

  if (trimmedEmail && driver.email.toLowerCase() === trimmedEmail) {
    return driver;
  }

  const enteredDigits = phone ? digits(phone) : '';
  const driverDigits = driver.phone ? digits(driver.phone) : '';

  if (enteredDigits.length > 0 && enteredDigits === driverDigits) {
    return driver;
  }

  return null;
};

const sessionForContact = (
  email: string | null | undefined,
  phone: string | null | undefined,
): ISessionUser => {
  const matchedDriver = findDriverByContact(email, phone);
  const normalizedEmail = email?.trim().toLowerCase() || null;
  const normalizedPhone = phone?.trim() || null;

  return {
    id: matchedDriver?.id ?? normalizedEmail ?? normalizedPhone ?? 'session',
    name: matchedDriver?.name ?? '',
    email: normalizedEmail,
    phone: normalizedPhone,
    avatarUrl: matchedDriver?.avatarUrl ?? null,
  };
};

const matchesIdentifier = (user: ILoginUser, identifier: string) => {
  const trimmed = identifier.trim();

  if (isEmail(trimmed)) {
    return user.email?.toLowerCase() === trimmed.toLowerCase();
  }

  const enteredDigits = digits(trimmed);
  const phoneDigits = user.phone ? digits(user.phone) : '';

  return enteredDigits.length > 0 && enteredDigits === phoneDigits;
};

export const credentialError = (identifier: string, password: string) => {
  if (!identifier.trim()) {
    return 'Enter an email or phone number.';
  }

  if (!password) {
    return 'Enter a password.';
  }

  if (!hasValidPassword(password)) {
    return PASSWORD_RULE;
  }

  return null;
};

export const findLoginUser = (identifier: string, password: string) =>
  users.find(
    user => matchesIdentifier(user, identifier) && user.password === password,
  ) ?? null;

export const isRegisteredIdentifier = (identifier: string) =>
  users.some(user => matchesIdentifier(user, identifier));

export const avatarForSession = (session: ISessionUser | null) => {
  if (!session) {
    return null;
  }

  if (session.avatarUrl) {
    return session.avatarUrl;
  }

  const loginUser = users.find(user => user.id === session.id);

  if (loginUser?.avatarUrl) {
    return loginUser.avatarUrl;
  }

  if (session.id === driver.id) {
    return driver.avatarUrl;
  }

  return null;
};

export const toSessionUser = (user: ILoginUser): ISessionUser => ({
  id: user.id,
  name: user.name,
  email: user.email?.trim().toLowerCase() || null,
  phone: user.phone?.trim() || null,
  avatarUrl: user.avatarUrl,
});

export const sessionFromSignUp = (identifier: string): ISessionUser => {
  const trimmed = identifier.trim();
  const email = isEmail(trimmed);

  return sessionForContact(email ? trimmed : null, email ? null : trimmed);
};
