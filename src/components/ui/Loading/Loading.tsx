import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Colors } from '~/styles/colors';

type Props = {
  backgroundColor?: string;
};

export function Loading({ backgroundColor }: Props) {
  return (
    <View style={[styles.container, backgroundColor && { backgroundColor }]}>
      <ActivityIndicator size="large" color={Colors.blue500} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
