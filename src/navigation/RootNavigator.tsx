import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppTabs } from '@/navigation/AppTabs';
import { AuthStack } from '@/navigation/AuthStack';
import { headerOptions } from '@/navigation/options';
import type { AppStackParamList } from '@/navigation/types';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import { SessionDetailsScreen } from '@/screens/SessionDetailsScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { useFilterStore } from '@/store/useFilterStore';

const Stack = createNativeStackNavigator<AppStackParamList>();

/** True once the saved filter has been read from storage. */
function useFilterRestored() {
  const [restored, setRestored] = useState(useFilterStore.persist.hasHydrated());
  useEffect(() => {
    const unsubscribe = useFilterStore.persist.onFinishHydration(() => setRestored(true));
    setRestored(useFilterStore.persist.hasHydrated());
    return unsubscribe;
  }, []);
  return restored;
}

export function RootNavigator() {
  const { session, loading } = useAuth();
  const restored = useFilterRestored();

  if (loading || !restored) return <SplashScreen />;

  return (
    <NavigationContainer>
      {session ? (
        <Stack.Navigator screenOptions={headerOptions}>
          <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
          <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} options={{ title: '' }} />
          <Stack.Screen
            name="BookSession"
            component={BookSessionScreen}
            options={{ presentation: 'modal', title: 'Book session' }}
          />
        </Stack.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}