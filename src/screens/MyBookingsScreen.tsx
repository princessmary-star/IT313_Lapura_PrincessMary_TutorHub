import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { colors } from '@/theme';
import { groupByDay } from '@/utils/schedule';

export function MyBookingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const sessions = useSessions();
  const bookings = useBookings();
  const booked = useBookedSessions();
  const sections = useMemo(() => groupByDay(booked), [booked]);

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
    <SectionList
      style={styles.list}
      sections={sections}
      keyExtractor={(item) => String(item.id)}
      refreshing={bookings.isRefetching}
      onRefresh={retry}
      renderSectionHeader={({ section }) => <Text style={styles.day}>{section.title}</Text>}
      renderItem={({ item }) => <SessionCard session={item} booked onPress={openSession} />}
      ListEmptyComponent={<Text style={styles.empty}>You have no bookings yet.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.background },
  day: { fontWeight: '800', color: colors.navy, marginHorizontal: 16, marginVertical: 8, fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});