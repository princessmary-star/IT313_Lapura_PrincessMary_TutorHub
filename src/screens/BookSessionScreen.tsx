import { useHeaderHeight } from '@react-navigation/elements';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { useBookedSessions } from '@/hooks/useBookedSessions';
import { useBookSession } from '@/hooks/useBookingMutations';
import { useSessions } from '@/hooks/useSessions';
import type { AppStackParamList } from '@/navigation/types';
import { colors } from '@/theme';
import { hasConflict } from '@/utils/hasConflict';
import { formatSchedule } from '@/utils/schedule';

type Props = NativeStackScreenProps<AppStackParamList, 'BookSession'>;
type Errors = { studentId?: string; topic?: string };

export function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions } = useSessions();
  const booked = useBookedSessions();
  const book = useBookSession();
  const headerHeight = useHeaderHeight();
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const session = sessions?.find((s) => s.id === sessionId);
  if (!session) return <StatusView message="Session not found." />;

  const conflict = hasConflict(session, booked);

  const submit = () => {
    const next: Errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'Student ID must be exactly 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Topic must be at least 5 characters.';
    setErrors(next);
    if (next.studentId || next.topic) return;

    book.mutate(
      { session_id: sessionId, student_id: studentId, topic: topic.trim() },
      { onSuccess: () => navigation.goBack() },
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding" keyboardVerticalOffset={headerHeight}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{session.subject}</Text>
        <Text style={styles.meta}>{formatSchedule(session)} · {session.room}</Text>

        {conflict && (
          <Text style={styles.warning}>
            This overlaps with {conflict.subject} ({formatSchedule(conflict)}), which you already booked.
          </Text>
        )}

        <FormField label="Student ID" value={studentId} onChangeText={setStudentId} error={errors.studentId} keyboardType="number-pad" maxLength={10} placeholder="10 digits" />
        <FormField label="Topic" value={topic} onChangeText={setTopic} error={errors.topic} placeholder="What do you need help with?" />

        {book.error && <Text style={styles.error}>{book.error.message}</Text>}

        <PrimaryButton
          title={book.isPending ? 'Booking...' : conflict ? 'Book anyway' : 'Book session'}
          onPress={submit}
          disabled={book.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, marginBottom: 16 },
  warning: { backgroundColor: colors.warningBg, color: colors.warningText, padding: 12, borderRadius: 8, marginBottom: 16 },
  error: { color: colors.danger },
});