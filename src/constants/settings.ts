import { Appearance } from 'react-native';

export const isDark = Appearance.getColorScheme() === 'dark'; // 'light' | 'dark' | null | undefined;
