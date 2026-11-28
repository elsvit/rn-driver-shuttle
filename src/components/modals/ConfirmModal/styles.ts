import { StyleSheet } from 'react-native';

import { Colors, spacing } from '~/styles';

export const styles = StyleSheet.create({
  backdropContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: Colors.black,
    opacity: 0.4,
  },
  sheet: {
    width: '90%',
    maxWidth: 520,
    borderRadius: 16,
    backgroundColor: Colors.white,
    padding: spacing(4),
    gap: spacing(3),
  },
  message: {
    color: Colors.grey800,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing(3),
  },
});
