import { StyleSheet, View } from 'react-native';

import { Text } from '~/components/ui/Text';
import { Colors, spacing } from '~/styles';
import type { IAssignment } from '~/types/IAssignmet';
import {
  assignmentClockTime,
  assignmentStatusLabel,
} from '~/utils/assignments';

type Props = {
  trip: IAssignment;
};

export const TripDetails = ({ trip }: Props) => (
  <View style={styles.root}>
    <Text variant="titleLarge" weight="bold">
      {trip.client}
    </Text>
    <Text variant="bodyMedium" style={styles.status}>
      {assignmentStatusLabel(trip.status)}
    </Text>

    <View style={styles.card}>
      <Text weight="bold">Bus</Text>
      <Text style={styles.line}>
        {trip.bus.plate} · {trip.bus.seats} seats · {trip.passengers} passengers
      </Text>
    </View>

    <View style={styles.card}>
      <Text weight="bold">Route</Text>
      <Text style={styles.line}>
        {assignmentClockTime(trip.start.time)} · {trip.start.place}
      </Text>
      <Text style={styles.line}>
        {assignmentClockTime(trip.end.time)} · {trip.end.place}
      </Text>
    </View>

    <View style={styles.card}>
      <Text weight="bold">Itinerary</Text>
      {trip.itinerary.map(stop => (
        <Text key={`${stop.time}-${stop.stop}`} style={styles.line}>
          {stop.time} · {stop.stop}
        </Text>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  root: {
    gap: spacing(3),
  },
  status: {
    color: Colors.blue600,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: spacing(3),
    borderWidth: 1,
    borderColor: Colors.grey200,
    gap: spacing(1),
  },
  line: {
    color: Colors.grey700,
  },
});
