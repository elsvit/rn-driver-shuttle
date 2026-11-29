import { Appearance, Platform } from 'react-native';

export const IS_IOS = Platform.OS === 'ios';
export const IS_ANDROID = Platform.OS === 'android';

export const DOWNLOAD_ASSIGNMENTS = 10;
export const DOWNLOAD_INBOX = 10;
export const INBOX_REFRESH_MS = 15000;

export const isDark = Appearance.getColorScheme() === 'dark'; // 'light' | 'dark' | null | undefined;
