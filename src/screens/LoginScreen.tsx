import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { AuthStackParamList } from '@/navigation/types';
import { signIn } from '@/services/authApi';
import { colors } from '@/theme';
import { validateAuth, type AuthErrors } from '@/utils/validateAuth';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<AuthErrors>({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const next = validateAuth(email, password);
    setErrors(next);
    setMessage('');
    if (next.email || next.password) return;
    setBusy(true);
    try {
      await signIn(email.trim(), password); // the navigator switches by itself
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Please try again.');
      setBusy(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Welcome to TutorHub</Text>
      <FormField label="Email" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" />
      <FormField label="Password" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry />
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <PrimaryButton title={busy ? 'Logging in...' : 'Log in'} onPress={submit} disabled={busy} />
      <PrimaryButton title="Create an account" onPress={() => navigation.navigate('Register')} disabled={busy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, marginBottom: 24 },
  message: { color: colors.danger },
});