import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';
import type {TutorSession} from '@/types/tutoring';
import { formatSchedule } from '@/utils/schedule';

type Props = {
    session: TutorSession;
    booked: boolean;
    onPress: (sessionId: number) => void;
};

export function SessionCard({ session, booked, onPress }: Props) {
    return (
        <Pressable
        onPress={() => onPress(session.id)}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
        <View style={[styles.circle, { backgroundColor: session.color}]}>
            <Text style ={styles.initial}>{session.subject.charAt(0)}</Text>
        </View>
        <View style={styles.body}>
            <Text style={styles.subject}>{session.subject}</Text>
            <Text>{session.category} · {formatSchedule(session)}</Text>
            <Text numberOfLines={2}>{session.description}</Text>
            {booked && <Text style={styles.booked}>Booked</Text>}
        </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 12, padding: 12, margin: 12, elevation: 3 },
    pressed: { opacity: 0.6 },
    circle: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center'},
    initial: { color: colors.white, fontSize: 20, fontWeight: '700' },
    body: { flex: 1, marginLeft: 12 },
    subject: { fontSize: 16, fontWeight: '700' },
    booked: { color: colors.success, fontWeight: '700' },
});