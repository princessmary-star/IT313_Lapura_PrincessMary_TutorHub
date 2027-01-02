import { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';
import type { TutorSession } from '@/types/tutoring';
import { formatSchedule } from '@/utils/schedule';

type Props = {
  session: TutorSession;
  booked: boolean;
  conflict?: boolean;
  onPress: (sessionId: number) => void;
};

function SessionCardBase({ session, booked, conflict = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.circle, { backgroundColor: session.color }]}>
        <Text style={styles.initial}>{session.subject.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.meta}>
          {session.category} · {formatSchedule(session)}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>
        <View style={styles.badges}>
          {booked && <Text style={[styles.badge, styles.booked]}>Booked</Text>}
          {conflict && <Text style={[styles.badge, styles.conflict]}>Conflict</Text>}
        </View>
      </View>
    </Pressable>
  );
}

export const SessionCard = memo(SessionCardBase);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 3 },
    }),
  },
  pressed: { opacity: 0.6 },
  circle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  initial: { color: colors.white, fontSize: 20, fontWeight: '700' },
  body: { flex: 1, marginLeft: 12 },
  subject: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { color: colors.muted, marginTop: 2 },
  description: { color: colors.text, marginTop: 4 },
  badges: { flexDirection: 'row', gap: 6, marginTop: 6 },
  badge: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, overflow: 'hidden' },
  booked: { backgroundColor: '#DCFCE7', color: colors.success },
  conflict: { backgroundColor: colors.warningBg, color: colors.warningText },
});