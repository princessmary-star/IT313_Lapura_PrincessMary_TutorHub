import { Alert, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';

export function ProfileScreen() {
  const { session } = useAuth();
  const logOut = () => signOut().catch((e: Error) => Alert.alert('Log out failed', e.message));

  return (
    <View style={styles.container}>
      <Text>{session?.user.email}</Text>
      <PrimaryButton title="Log out" variant="danger" onPress={logOut} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 24, gap: 12 } });