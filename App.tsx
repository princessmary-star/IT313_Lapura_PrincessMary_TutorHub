import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SessionCard } from '@/components/SessionCard';
import { sessions } from '@/data/sessions';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <SessionCard session={sessions[0]} booked={false} onPress={() => {}} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}