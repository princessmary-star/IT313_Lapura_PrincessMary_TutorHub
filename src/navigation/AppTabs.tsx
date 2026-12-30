import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { headerOptions } from '@/navigation/options';
import type { AppTabsParamList } from '@/navigation/types';
import { PlaceholderScreen } from '@/screens/PlaceholderScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { colors } from '@/theme';

const Tab = createBottomTabNavigator<AppTabsParamList>();

export function AppTabs() {
  return (
    <Tab.Navigator screenOptions={{ ...headerOptions, tabBarActiveTintColor: colors.navy }}>
      <Tab.Screen name="Sessions" component={SessionsScreen}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="school" color={color} size={size} /> }} />
      <Tab.Screen name="MyBookings" component={PlaceholderScreen}
        options={{ title: 'My Bookings', tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color} size={size} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen}
        options={{ tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
}