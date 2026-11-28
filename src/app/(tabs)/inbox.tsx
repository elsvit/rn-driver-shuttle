import { ScrollView, StyleSheet } from 'react-native';

import { Screen } from '~/components/blocks/Screen';
import { InboxItem } from '~/components/inbox';
import { inboxMessages } from '~/data/messages';
import { useTabScreenListBottomPadding } from '~/hooks/useTabBarBottomInset';
import { spacing } from '~/styles';

export default function InboxTab() {
  const listBottomPadding = useTabScreenListBottomPadding();

  return (
    <Screen title="Inbox" showAccount>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: listBottomPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {inboxMessages.map(message => (
          <InboxItem key={message.id} message={message} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    gap: spacing(2),
  },
});
