import { fireEvent, render, screen } from '@testing-library/react-native';
import { SessionCard } from '@/components/SessionCard';
import type { TutorSession } from '@/types/tutoring';

const session: TutorSession = {
  id: 7, subject: 'Discrete Math', tutor: 'Nina Flores', category: 'Math', description: 'Logic and sets',
  day: 'Fri', start_time: '14:00', end_time: '15:30', room: 'Room 201', lat: 0, lng: 0, seats: 5, color: '#DB2777',
};

describe('SessionCard', () => {
  it('shows the subject and schedule, and passes the id on press', async () => {
    const onPress = jest.fn();
    await render(<SessionCard session={session} booked={false} onPress={onPress} />);
    expect(screen.getByText('Math · Fri 14:00–15:30')).toBeOnTheScreen();
    expect(screen.queryByText('Booked')).toBeNull();
    await fireEvent.press(screen.getByText('Discrete Math'));
    expect(onPress).toHaveBeenCalledWith(7);
  });

  it('shows the Booked badge', async () => {
    await render(<SessionCard session={session} booked onPress={jest.fn()} />);
    expect(screen.getByText('Booked')).toBeOnTheScreen();
  });
});