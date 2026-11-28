import { Modal, Pressable, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, ButtonColors } from '~/components/ui/Button';
import { Text } from '~/components/ui/Text';
import { Colors } from '~/styles';

import { styles } from './styles';

export type ConfirmModalProps = {
  isVisible?: boolean;
  onRequestClose: () => void;
  onConfirm?: () => void;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmBgColor?: ButtonColors;
};

export const ConfirmModal = ({
  isVisible,
  onRequestClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'OK',
  cancelLabel,
  confirmBgColor = ButtonColors.Blue,
}: ConfirmModalProps) => {
  const handleConfirm = () => {
    onConfirm?.();
    onRequestClose();
  };

  return (
    <Modal
      visible={isVisible}
      animationType="fade"
      transparent
      onRequestClose={onRequestClose}
    >
      <SafeAreaView style={styles.backdropContainer}>
        <Pressable style={styles.backdrop} onPress={onRequestClose} />
        <View style={styles.sheet}>
          {title ? (
            <Text variant="titleMedium" weight="bold">
              {title}
            </Text>
          ) : null}
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <View style={styles.actions}>
            {cancelLabel ? (
              <Button
                bgColor={ButtonColors.Gray}
                textColor={Colors.grey900}
                onPress={onRequestClose}
              >
                {cancelLabel}
              </Button>
            ) : null}
            <Button bgColor={confirmBgColor} onPress={handleConfirm}>
              {confirmLabel}
            </Button>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};
