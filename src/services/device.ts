import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import type { Coords } from '@/types/tutoring';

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

// The system photo picker needs no permission: the user chooses one picture.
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