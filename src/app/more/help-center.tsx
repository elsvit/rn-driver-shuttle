import { Screen } from '~/components/blocks/Screen';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

export default function HelpCenterScreen() {
  return (
    <Screen title="Help Center" showBack>
      <Text style={{ paddingHorizontal: spacing(4), color: Colors.grey700 }}>
        Guides for assignments, messages, and account help.
      </Text>
    </Screen>
  );
}
