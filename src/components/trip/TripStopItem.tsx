import { StyleSheet, View } from 'react-native';

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch } from 'react-redux';

import { Button } from '~/components/ui/Button';
import { Text } from '~/components/ui/Text';
import {
  pressStopArrived,
  pressStopDeparted,
  pressStopSkip,
} from '~/store/trip';
import { Colors, spacing } from '~/styles';
import { ETripStopStatus, type ITripStop } from '~/types/ITrip';

type Props = {
  stop: ITripStop;
  index: number;
  isLast: boolean;
  readOnly?: boolean;
  actionsEnabled?: boolean;
  locked?: boolean;
  onLocked?: () => void;
};

const circleColor = (status: ETripStopStatus) => {
  if (status === ETripStopStatus.Skipped) {
    return Colors.brightRed500;
  }

  if (status === ETripStopStatus.Done || status === ETripStopStatus.DoneOpen) {
    return Colors.green500;
  }

  return Colors.grey400;
};

export const TripStopItem = ({
  stop,
  index,
  isLast,
  readOnly = false,
  actionsEnabled = false,
  locked = false,
  onLocked,
}: Props) => {
  const dispatch = useDispatch();
  const isEndpoint = index === 0 || isLast;
  const skipped = stop.status === ETripStopStatus.Skipped;
  const showArrive =
    !stop.arrivedAt &&
    !skipped &&
    stop.status !== ETripStopStatus.Done &&
    stop.status !== ETripStopStatus.DoneOpen;
  const showDepart = Boolean(stop.arrivedAt) && !stop.departedAt && !isLast;
  const showSkip =
    !isEndpoint && !stop.arrivedAt && stop.status !== ETripStopStatus.Done;

  return (
    <View style={styles.row}>
      <View style={styles.rail}>
        <View
          style={[styles.circle, { backgroundColor: circleColor(stop.status) }]}
        >
          <Text weight="bold" style={styles.circleText}>
            {index + 1}
          </Text>
        </View>
        {isLast ? null : <View style={styles.line} />}
      </View>
      <View style={styles.body}>
        <Text weight="bold" style={styles.name}>
          {stop.name}
        </Text>
        <View style={styles.infoRow}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            color={Colors.grey600}
          />
          <Text variant="bodyMedium" style={styles.infoText}>
            {stop.time}
          </Text>
        </View>
        {/* temporary: passengers hidden
        <View style={styles.infoRow}>
          <MaterialCommunityIcons
            name="account-group-outline"
            size={16}
            color={Colors.grey600}
          />
          <Text variant="bodyMedium" style={styles.infoText}>
            {stop.passengers} passengers
          </Text>
        </View>
        */}
        {readOnly || !actionsEnabled ? (
          stop.arrivedAt || stop.departedAt ? (
            <View style={styles.actions}>
              {stop.arrivedAt ? (
                <Text variant="bodyMedium" style={styles.stamp}>
                  Arrived: {stop.arrivedAt}
                </Text>
              ) : null}
              {stop.departedAt ? (
                <Text variant="bodyMedium" style={styles.stamp}>
                  Departed: {stop.departedAt}
                </Text>
              ) : null}
            </View>
          ) : null
        ) : (
          <View style={styles.actions}>
            {stop.arrivedAt ? (
              <Text variant="bodyMedium" style={styles.stamp}>
                Arrived: {stop.arrivedAt}
              </Text>
            ) : showArrive ? (
              <Button
                buttonColor={Colors.green200}
                textColor={Colors.green800}
                style={styles.action}
                contentStyle={styles.actionContent}
                labelStyle={styles.actionLabel}
                onPress={() =>
                  locked ? onLocked?.() : dispatch(pressStopArrived(stop.id))
                }
              >
                Arrived
              </Button>
            ) : null}
            {stop.departedAt ? (
              <Text variant="bodyMedium" style={styles.stamp}>
                Departed: {stop.departedAt}
              </Text>
            ) : showDepart ? (
              <Button
                buttonColor={Colors.green200}
                textColor={Colors.green800}
                style={styles.action}
                contentStyle={styles.actionContent}
                labelStyle={styles.actionLabel}
                onPress={() =>
                  locked ? onLocked?.() : dispatch(pressStopDeparted(stop.id))
                }
              >
                Departed
              </Button>
            ) : null}
            {showSkip ? (
              <Button
                buttonColor={skipped ? Colors.brightRed500 : Colors.grey100}
                textColor={skipped ? Colors.white : Colors.grey700}
                style={styles.action}
                contentStyle={styles.actionContent}
                labelStyle={styles.actionLabel}
                onPress={() =>
                  locked ? onLocked?.() : dispatch(pressStopSkip(stop.id))
                }
              >
                {skipped ? 'Skipped' : 'Skip stop'}
              </Button>
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing(3),
  },
  rail: {
    width: 28,
    alignItems: 'center',
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleText: {
    color: Colors.white,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: spacing(1),
    backgroundColor: Colors.grey300,
  },
  body: {
    flex: 1,
    paddingBottom: spacing(4),
    gap: spacing(1),
  },
  name: {
    color: Colors.grey900,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },
  infoText: {
    flex: 1,
    color: Colors.grey700,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing(2),
    marginTop: spacing(1),
  },
  action: {
    minWidth: 0,
  },
  actionContent: {
    height: 36,
  },
  actionLabel: {
    marginVertical: 0,
    lineHeight: 18,
  },
  stamp: {
    color: Colors.green600,
  },
});
