import { useState } from 'react';
import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/services/authApi';
import { choosePhoto, takePhoto, type PhotoResult } from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';
import { colors } from '@/theme';

export function ProfileScreen() {
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const photo = useProfileStore((s) => s.photos[userId]);
  const setPhoto = useProfileStore((s) => s.setPhoto);
  const [busy, setBusy] = useState(false);

  const pick = async (source: () => Promise<PhotoResult>) => {
    try {
      const result = await source();
      if (result.status === 'ok') setPhoto(userId, result.uri);
      else if (result.status === 'denied') {
        Alert.alert('Camera permission', 'Allow the camera to take a profile photo.');
      } else if (result.status === 'blocked') {
        Alert.alert('Camera is blocked', 'Turn on the camera permission in Settings.', [
          { text: 'Not now' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]);
      }
    } catch {
      Alert.alert('Photo failed', 'Please try again.');
    }
  };

  const logOut = async () => {
    setBusy(true);
    try {
      await signOut();
    } catch (e) {
      Alert.alert('Log out failed', e instanceof Error ? e.message : 'Please try again.');
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      {photo ? (
        <Image source={{ uri: photo }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.placeholder]}>
          <Text style={styles.letter}>{session?.user.email?.charAt(0).toUpperCase()}</Text>
        </View>
      )}
      <Text style={styles.email}>{session?.user.email}</Text>
      <View style={styles.actions}>
        <PrimaryButton title="Choose photo" onPress={() => pick(choosePhoto)} />
        <PrimaryButton title="Take photo" onPress={() => pick(takePhoto)} />
        <PrimaryButton title="Log out" variant="danger" onPress={logOut} disabled={busy} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 24, backgroundColor: colors.background },
  photo: { width: 140, height: 140, borderRadius: 70 },
  placeholder: { backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  letter: { color: colors.white, fontSize: 56, fontWeight: '800' },
  email: { marginVertical: 16, color: colors.text, fontSize: 16 },
  actions: { alignSelf: 'stretch' },
});