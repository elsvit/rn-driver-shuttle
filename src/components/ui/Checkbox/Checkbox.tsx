import React from 'react';
import type { ComponentProps } from 'react';

import { Checkbox as PaperCheckbox } from 'react-native-paper';

import { Colors } from '~/styles/colors';
import { useAppTheme } from '~/styles/paperTheme';

export type PaperCheckboxProps = ComponentProps<typeof PaperCheckbox>;

export const Checkbox: React.FC<PaperCheckboxProps> = ({
  color,
  uncheckedColor,
  ...rest
}) => {
  const theme = useAppTheme();

  return (
    <PaperCheckbox
      color={color ?? theme.colors.primary}
      uncheckedColor={uncheckedColor ?? Colors.grey400}
      {...rest}
    />
  );
};
