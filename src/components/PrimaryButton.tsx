import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme';

type Props = { title: string; onPress: () => void; disabled?: boolean; variant?: 'primary' | 'danger' };

export function PrimaryButton({ title, onPress, disabled = false, variant = 'primary' }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'danger' && styles.danger,
        (pressed || disabled) && styles.dimmed,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.navy, borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 10 },
  danger: { backgroundColor: colors.danger },
  dimmed: { opacity: 0.6 },
  title: { color: colors.white, fontWeight: '700', fontSize: 16 },
});