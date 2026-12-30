import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { colors } from '@/theme';
import type { CategoryFilter } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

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
  const filtered = filterSessions(data ?? [], query, category);

  const openSession = (sessionId: number) => {
    navigation.navigate('SessionDetails', { sessionId });
  };

  if (isPending) return <StatusView loading message="Loading sessions..." />;
  if (isError && !data) {
    return <StatusView message="Could not load sessions. Check your connection." onRetry={() => refetch()} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        <TextInput style={styles.search} placeholder="Search subject or tutor" value={query} onChangeText={setQuery} />
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
          ))}
        </View>
        <Pressable onPress={clear}>
          <Text>Clear filters</Text>
        </Pressable>
      </View>
      <FlatList
        data={filtered}
        refreshing={isRefetching}
        onRefresh={refetch}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <SessionCard session={item} booked={booked.some((b) => b.id === item.id)} onPress={openSession} />}
        ListHeaderComponent={<Text style={styles.header}>{filtered.length} sessions</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No sessions match your search.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  filters: { padding: 16, gap: 10 },
  search: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, padding: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  header: { marginHorizontal: 16, marginBottom: 8, color: colors.muted },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});