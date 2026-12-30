import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SessionsScreen } from '@/screens/SessionsScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <SessionsScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}