import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { formatSchedule } from '@/utils/schedule';

type Props = NativeStackScreenProps<AppStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions, isPending } = useSessions();
  const session = sessions?.find((s) => s.id === sessionId);

  useLayoutEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  if (isPending) return <StatusView loading />;
  if (!session) return <Text>Session not found.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.subject}>{session.subject}</Text>
      <Text>Tutor: {session.tutor}</Text>
      <Text>{session.category} · {formatSchedule(session)}</Text>
      <Text>Room: {session.room}</Text>
      <Text>{session.description}</Text>
      <PrimaryButton title="Book this session" onPress={() => navigation.navigate('BookSession', { sessionId })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 6 },
  subject: { fontSize: 24, fontWeight: '800' },
});