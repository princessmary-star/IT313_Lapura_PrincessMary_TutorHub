import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useCancelBooking, useCheckIn } from '@/hooks/useBookingMutations';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import {
  REMINDER_SECONDS,
  cancelReminder,
  getCurrentCoords,
  hasReminder,
  scheduleReminder,
} from '@/services/device';
import { colors } from '@/theme';
import { distanceM } from '@/utils/distance';
import { formatSchedule } from '@/utils/schedule';

const CHECK_IN_RADIUS_M = 200;

type Props = NativeStackScreenProps<AppStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions, isPending } = useSessions();
  const { data: bookings } = useBookings();
  const cancel = useCancelBooking();
  const checkIn = useCheckIn();
  const [locating, setLocating] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const session = sessions?.find((s) => s.id === sessionId);
  const booking = bookings?.find((b) => b.session_id === sessionId);

  useLayoutEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  useEffect(() => {
    hasReminder(sessionId).then(setReminderSet).catch(() => setReminderSet(false));
    return () => clearTimeout(timer.current);
  }, [sessionId]);

  if (isPending) return <StatusView loading />;
  if (!session) return <StatusView message="Session not found." />;

  const handleCheckIn = async () => {
    setLocating(true);
    try {
      const here = await getCurrentCoords();
      if (!here) {
        Alert.alert('Location needed', 'Allow location so TutorHub can confirm you are at the room.', [
          { text: 'Not now' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]);
        return;
      }
      const meters = distanceM(here, session);
      if (meters > CHECK_IN_RADIUS_M) {
        Alert.alert('Too far away', `You are about ${Math.round(meters)} m from ${session.room}. Come within ${CHECK_IN_RADIUS_M} m.`);
        return;
      }
      if (booking) await checkIn.mutateAsync(booking.id);
    } catch {
      Alert.alert('Check-in failed', 'Turn on location and your connection, then try again.');
    } finally {
      setLocating(false);
    }
  };

  const toggleReminder = async () => {
    try {
      clearTimeout(timer.current);
      if (reminderSet) {
        await cancelReminder(session.id);
        setReminderSet(false);
        return;
      }
      if (!(await scheduleReminder(session))) {
        Alert.alert('Notifications are off', 'Allow notifications to get reminders.', [
          { text: 'Not now' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]);
        return;
      }
      setReminderSet(true);
      timer.current = setTimeout(() => setReminderSet(false), REMINDER_SECONDS * 1000);
    } catch {
      Alert.alert('Reminder failed', 'Please try again.');
    }
  };

  const confirmCancel = (bookingId: number) =>
    Alert.alert('Cancel booking?', `Your seat for ${session.subject} will be removed.`, [
      { text: 'Keep' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancel.mutate(bookingId, { onError: (e) => Alert.alert('Error', e.message) }),
      },
    ]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.line}>Tutor: {session.tutor}</Text>
      <Text style={styles.line}>{session.category} · {formatSchedule(session)}</Text>
      <Text style={styles.line}>Room: {session.room}</Text>
      <Text style={styles.line}>Seats: {session.seats}</Text>
      <Text style={styles.description}>{session.description}</Text>

      {booking?.checked_in && <Text style={styles.checked}>✓ Checked in</Text>}

      {booking ? (
        <>
          {!booking.checked_in && (
            <PrimaryButton title={locating ? 'Checking location...' : 'Check in'} onPress={handleCheckIn} disabled={locating} />
          )}
          <PrimaryButton title={reminderSet ? 'Cancel reminder' : 'Remind me'} onPress={toggleReminder} />
          <PrimaryButton title="Cancel booking" variant="danger" onPress={() => confirmCancel(booking.id)} disabled={cancel.isPending} />
        </>
      ) : (
        <PrimaryButton title="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId })} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  subject: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: 8 },
  line: { color: colors.text, marginBottom: 4 },
  description: { color: colors.muted, marginVertical: 12 },
  checked: { color: colors.success, fontWeight: '800', fontSize: 16 },
});