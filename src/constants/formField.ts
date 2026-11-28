import { Colors } from '~/styles/colors';

/** Always light appearance for inputs and selectors, regardless of app theme. */
export const FORM_FIELD = {
  background: Colors.white,
  text: Colors.grey900,
  label: Colors.grey700,
  border: Colors.grey400,
  borderActive: Colors.grey700,
  menuBackground: Colors.white,
  menuText: Colors.grey900,
} as const;

export const FORM_FIELD_PAPER_THEME = {
  colors: {
    onSurfaceVariant: FORM_FIELD.label,
    primary: FORM_FIELD.label,
    onSurface: FORM_FIELD.text,
    surface: FORM_FIELD.background,
    background: FORM_FIELD.background,
  },
} as const;

export const FORM_FIELD_MENU_THEME = {
  colors: {
    onSurface: FORM_FIELD.menuText,
    surface: FORM_FIELD.menuBackground,
  },
} as const;

/** Screen titles and list text — always dark on light surfaces. */
export const SCREEN_TEXT = {
  primary: FORM_FIELD.text,
  secondary: FORM_FIELD.label,
} as const;
