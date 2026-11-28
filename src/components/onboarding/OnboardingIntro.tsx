import { ScrollView, StyleSheet } from 'react-native';

import { Button } from '~/components/ui/Button';
import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';

type Props = {
  onContinue: () => void;
};

export const OnboardingIntro = ({ onContinue }: Props) => (
  <ScrollView
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
  >
    <Text variant="titleMedium" weight="bold" style={styles.heading}>
      Assignments in the driver{"'"}s pocket
    </Text>
    <Text style={styles.body}>
      See your assignments by date. Each one is a single job: your bus, the
      start time, and the pickup place. Open the current trip for the route
      and stops, read dispatch messages in Inbox, and update the job as you
      go.
    </Text>
    <Button isFullSize onPress={onContinue}>
      Continue
    </Button>
  </ScrollView>
);

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    paddingTop: spacing(4),
    paddingBottom: spacing(6),
    gap: spacing(4),
  },
  heading: {
    color: Colors.grey900,
  },
  body: {
    color: Colors.grey700,
  },
});
