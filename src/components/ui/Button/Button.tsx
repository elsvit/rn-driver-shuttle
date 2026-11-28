import React from 'react';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button as PaperButton } from 'react-native-paper';

import { BUTTON_HEIGHT } from '~/constants/sizes';
import { Colors } from '~/styles/colors';

export type PaperButtonProps = ComponentProps<typeof PaperButton>;

export enum ButtonColors {
  Blue = 'Blue',
  Green = 'Green',
  Orange = 'Orange',
  Violet = 'Violet',
  Red = 'Red',
  Gray = 'Gray',
}

export const COLOR_MAP: Record<ButtonColors, string> = {
  [ButtonColors.Blue]: Colors.blue500,
  [ButtonColors.Green]: Colors.green500,
  [ButtonColors.Orange]: Colors.orange500,
  [ButtonColors.Violet]: Colors.violet500,
  [ButtonColors.Red]: Colors.red500,
  [ButtonColors.Gray]: Colors.grey400,
};

export type ButtonProps = PaperButtonProps & {
  isFullSize?: boolean;
  bgColor?: ButtonColors;
};

export const Button = React.forwardRef<
  React.ComponentRef<typeof PaperButton>,
  ButtonProps
>(function Button(
  {
    isFullSize = false,
    bgColor = ButtonColors.Blue,
    style,
    contentStyle,
    buttonColor,
    mode = 'contained',
    textColor,
    labelStyle,
    ...rest
  },
  ref,
) {
  const resolvedButtonColor = buttonColor ?? COLOR_MAP[bgColor];

  const resolvedTextColor =
    textColor ??
    (mode === 'contained' && resolvedButtonColor ? Colors.white : undefined);

  const resolvedLabelStyle =
    mode === 'contained' && resolvedButtonColor && !textColor
      ? [styles.containedLabel, labelStyle]
      : labelStyle;

  const paperButtonProps = {
    ...rest,
    mode,
    buttonColor: resolvedButtonColor,
    textColor: resolvedTextColor,
    labelStyle: resolvedLabelStyle,
    style: [styles.baseRadius, !isFullSize && styles.minWidth, style],
    contentStyle: [styles.fixedHeight, contentStyle],
  };

  if (isFullSize) {
    return (
      <View style={styles.fullWidthWrapper}>
        <PaperButton ref={ref} {...paperButtonProps} />
      </View>
    );
  }

  return <PaperButton ref={ref} {...paperButtonProps} />;
});

const styles = StyleSheet.create({
  baseRadius: {
    borderRadius: 12,
  },
  fullWidthWrapper: {
    width: '100%',
  },
  minWidth: {
    minWidth: 120,
  },
  fixedHeight: {
    height: BUTTON_HEIGHT,
  },
  containedLabel: {
    color: Colors.white,
  },
});
