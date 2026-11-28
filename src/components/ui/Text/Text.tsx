import type { ComponentProps } from 'react';
import { StyleProp, TextStyle } from 'react-native';

import { Text as PaperText } from 'react-native-paper';

import { SCREEN_TEXT } from '~/constants/formField';

export type PaperTextProps = ComponentProps<typeof PaperText>;

type Weight = 'regular' | 'medium' | 'bold';

type Props = PaperTextProps & {
  weight?: Weight;
  color?: string;
};

const FONT_WEIGHT: Record<Weight, TextStyle['fontWeight']> = {
  regular: '400',
  medium: '500',
  bold: '700',
};

export const Text = ({
  weight = 'regular',
  variant = 'bodyMedium',
  color,
  style,
  children,
  ...rest
}: Props) => {
  const textStyle: StyleProp<TextStyle> = {
    fontWeight: FONT_WEIGHT[weight],
    color: color ?? SCREEN_TEXT.primary,
  };

  return (
    <PaperText variant={variant} style={[textStyle, style]} {...rest}>
      {children}
    </PaperText>
  );
};
