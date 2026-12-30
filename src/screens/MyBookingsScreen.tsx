import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { colors } from '@/theme';

export function MyBookingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const sessions = useSessions();
  const bookings = useBookings();
  const booked = useBookedSessions();

  const openSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );

  const retry = () => {
    sessions.refetch();
    bookings.refetch();
  };

  if (sessions.isPending || bookings.isPending) return <StatusView loading />;
  if ((sessions.isError && !sessions.data) || (bookings.isError && !bookings.data)) {
    return <StatusView message="Could not load your bookings." onRetry={retry} />;
  }

  return (
    <FlatList
      style={styles.list}
      data={booked}
      keyExtractor={(item) => String(item.id)}
      refreshing={bookings.isRefetching}
      onRefresh={retry}
      renderItem={({ item }) => <SessionCard session={item} booked onPress={openSession} />}
      ListEmptyComponent={<Text style={styles.empty}>You have no bookings yet.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.background },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});