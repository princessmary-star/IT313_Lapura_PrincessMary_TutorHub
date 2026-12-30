import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { signUp } from '@/services/authApi';
import { colors } from '@/theme';
import { validateAuth, type AuthErrors } from '@/utils/validateAuth';

export function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<AuthErrors>({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const next = validateAuth(email, password, confirm);
    setErrors(next);
    setMessage('');
    if (next.email || next.password || next.confirm) return;
    setBusy(true);
    try {
      const signedIn = await signUp(email.trim(), password);
      if (!signedIn) {
        setMessage('Check your email to confirm your account, then log in.');
        setBusy(false);
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Please try again.');
      setBusy(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <FormField label="Email" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" />
      <FormField label="Password" value={password} onChangeText={setPassword} error={errors.password} secureTextEntry />
      <FormField label="Confirm password" value={confirm} onChangeText={setConfirm} error={errors.confirm} secureTextEntry />
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <PrimaryButton title={busy ? 'Creating account...' : 'Register'} onPress={submit} disabled={busy} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24 },
  message: { color: colors.danger },
});