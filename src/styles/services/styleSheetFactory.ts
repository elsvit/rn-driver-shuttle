import { useColorScheme } from 'react-native';

import { darkPalette, lightPalette } from '../palette';
import { registerThemes } from './registerThemes';

const useAppearance = (): 'light' | 'dark' => useColorScheme() ?? 'light';

export const styleSheetFactory = registerThemes(
  { light: lightPalette, dark: darkPalette },
  useAppearance,
);

export const SPACING = 4;

export const spacing = (size = 1) => SPACING * size;
