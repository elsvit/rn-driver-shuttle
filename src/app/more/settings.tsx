import { Screen } from '~/components/blocks/Screen';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

export default function SettingsScreen() {
  return (
    <Screen title="Settings" showBack>
      <Text style={{ paddingHorizontal: spacing(4), color: Colors.grey700 }}>
        Account, language, and app preferences.
      </Text>
    </Screen>
  );
}
