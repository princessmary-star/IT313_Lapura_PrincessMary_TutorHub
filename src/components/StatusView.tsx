import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/theme';

type Props = { loading?: boolean; message?: string; onRetry?: () => void };

export function StatusView({ loading = false, message, onRetry }: Props) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color={colors.navy} />}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {onRetry && <PrimaryButton title="Retry" onPress={onRetry} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  message: { textAlign: 'center', color: colors.muted, fontSize: 16 },
});