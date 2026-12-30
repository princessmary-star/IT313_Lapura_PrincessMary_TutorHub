import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppTabs } from '@/navigation/AppTabs';
import { headerOptions } from '@/navigation/options';
import type { AppStackParamList } from '@/navigation/types';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import { SessionDetailsScreen } from '@/screens/SessionDetailsScreen';

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1 } } });
const Stack = createNativeStackNavigator<AppStackParamList>();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={headerOptions}>
          <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
          <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} options={{ title: '' }} />
          <Stack.Screen name="BookSession" component={BookSessionScreen}
            options={{ presentation: 'modal', title: 'Book session' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
    </QueryClientProvider>
  );
}