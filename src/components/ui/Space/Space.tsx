import { memo } from 'react';
import { View } from 'react-native';

export const SPACE_SIZE = 4;

type SpaceProps = {
  size?: number;
  horizontal?: boolean;
};

const Space = memo(({ size = 1, horizontal = false }: SpaceProps) => {
  if (horizontal) {
    return <View style={{ width: size * SPACE_SIZE }} />;
  }

  return <View style={{ height: size * SPACE_SIZE }} />;
});

Space.displayName = 'Space';

export { Space };
