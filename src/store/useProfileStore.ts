import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ProfileState = {
  /** Photo address per user, so accounts on one phone do not share a photo. */
  photos: Record<string, string>;
  setPhoto: (userId: string, uri: string) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photos: {},
      setPhoto: (userId, uri) => set((s) => ({ photos: { ...s.photos, [userId]: uri } })),
    }),
    { name: 'tutorhub:profile:v1', storage: createJSONStorage(() => AsyncStorage) },
  ),
);