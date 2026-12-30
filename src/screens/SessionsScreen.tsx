import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { colors } from '@/theme';
import type { CategoryFilter } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

const CATEGORIES: CategoryFilter[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];

export function SessionsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { data } = useSessions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const filtered = filterSessions(data, query, category);

  const openSession = (sessionId: number) => {
    navigation.navigate('SessionDetails', { sessionId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        <TextInput style={styles.search} placeholder="Search subject or tutor" value={query} onChangeText={setQuery} />
        <View style={styles.chips}>
          {CATEGORIES.map((c) => (
            <FilterChip key={c} label={c} selected={c === category} onPress={() => setCategory(c)} />
          ))}
        </View>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <SessionCard session={item} booked={false} onPress={openSession} />}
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