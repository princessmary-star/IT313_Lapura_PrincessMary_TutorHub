import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

type Props = { label: string; selected: boolean; onPress:() => void };

export function FilterChip({ label, selected, onPress }: Props) {
    return (
        <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected }}
        onPress={onPress}
        style={({ pressed }) => [styles.chip, selected && styles.selected, pressed && styles.pressed]}
        >
            <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
    selected: { backgroundColor: colors.navy, borderColor: colors.navy },
    pressed: { opacity: 0.6 },
    label: { color: colors.text },
    selectedLabel: { color: colors.white, fontWeight: '700' },
});