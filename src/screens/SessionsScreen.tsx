import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { colors } from '@/theme';
import type { CategoryFilter, TutorSession } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const CATEGORIES: CategoryFilter[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { data, isPending, isError, isRefetching, refetch } = useSessions();
  const booked = useBookedSessions();

  const query = useFilterStore((s) => s.query);
  const category = useFilterStore((s) => s.category);
  const setQuery = useFilterStore((s) => s.setQuery);
  const setCategory = useFilterStore((s) => s.setCategory);
  const clear = useFilterStore((s) => s.clear);

  const filtered = useMemo(() => filterSessions(data ?? [], query, category), [data, query, category]);

  const openSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: TutorSession }) => {
      const isBooked = booked.some((b) => b.id === item.id);
      return (
        <SessionCard
          session={item}
          booked={isBooked}
          conflict={!isBooked && hasConflict(item, booked) !== null}
          onPress={openSession}
        />
      );
    },
    [booked, openSession],
  );

  if (isPending) return <StatusView loading message="Loading sessions..." />;
  if (isError && !data) {
    return <StatusView message="Could not load sessions. Check your connection." onRetry={() => refetch()} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.search}
            placeholder="Search subject or tutor"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
          <Pressable accessibilityRole="button" onPress={clear}>
            <Text style={styles.clear}>Clear</Text>
          </Pressable>
        </View>
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
          ))}
        </View>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshing={isRefetching}
        onRefresh={refetch}
        ListHeaderComponent={<Text style={styles.header}>{filtered.length} sessions</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No sessions match your search.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  filters: { padding: 16, paddingBottom: 8, gap: 10 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  search: { flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 10, color: colors.text },
  clear: { color: colors.navy, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  header: { marginHorizontal: 16, marginBottom: 8, color: colors.muted },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});