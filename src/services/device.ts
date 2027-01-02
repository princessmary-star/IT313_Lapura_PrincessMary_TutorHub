import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Coords, TutorSession } from '@/types/tutoring';

export const REMINDER_SECONDS = 5; 
const CHANNEL_ID = 'reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export type PhotoResult =
  | { status: 'ok'; uri: string }
  | { status: 'canceled' }
  | { status: 'denied' }
  | { status: 'blocked' };

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

function toResult(result: ImagePicker.ImagePickerResult): PhotoResult {
  if (result.canceled) return { status: 'canceled' };
  return { status: 'ok', uri: result.assets[0].uri };
}

export async function choosePhoto(): Promise<PhotoResult> {
  return toResult(await ImagePicker.launchImageLibraryAsync(pickerOptions));
}

export async function takePhoto(): Promise<PhotoResult> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    return { status: permission.canAskAgain ? 'denied' : 'blocked' };
  }
  return toResult(await ImagePicker.launchCameraAsync(pickerOptions));
}

/** Returns null when the location permission is refused. */
export async function getCurrentCoords(): Promise<Coords | null> {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) return null;
  const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
  return { lat: coords.latitude, lng: coords.longitude };
}

const reminderId = (sessionId: number) => `reminder-${sessionId}`;

export async function hasReminder(sessionId: number): Promise<boolean> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.some((n) => n.identifier === reminderId(sessionId));
}

export async function scheduleReminder(session: TutorSession): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Session reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return false;
  await Notifications.scheduleNotificationAsync({
    identifier: reminderId(session.id),
    content: {
      title: `Tutoring: ${session.subject}`,
      body: `Your session is in ${session.room}.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: REMINDER_SECONDS,
      channelId: CHANNEL_ID,
    },
  });
  return true;
}

export async function cancelReminder(sessionId: number): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(reminderId(sessionId));
}