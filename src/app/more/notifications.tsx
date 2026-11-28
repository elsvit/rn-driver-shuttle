import { Screen } from '~/components/blocks/Screen';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

export default function NotificationsScreen() {
  return (
    <Screen title="Notifications" showBack>
      <Text style={{ paddingHorizontal: spacing(4), color: Colors.grey700 }}>
        Choose which trip and message alerts you receive.
      </Text>
    </Screen>
  );
}
