import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, ScrollView } from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import type { AppStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'BookSession'>;
type Errors = { studentId?: string; topic?: string };

export function BookSessionScreen({ navigation }: Props) {
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const submit = () => {
    const next: Errors = {};
    if (!/^\d{10}$/.test(studentId)) next.studentId = 'Student ID must be exactly 10 digits.';
    if (topic.trim().length < 5) next.topic = 'Topic must be at least 5 characters.';
    setErrors(next);
    if (next.studentId || next.topic) return;
    Alert.alert('Booked', 'Your booking was received.');
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <FormField label="Student ID" value={studentId} onChangeText={setStudentId} error={errors.studentId}
          keyboardType="number-pad" maxLength={10} />
        <FormField label="Topic" value={topic} onChangeText={setTopic} error={errors.topic} />
        <PrimaryButton title="Book session" onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}