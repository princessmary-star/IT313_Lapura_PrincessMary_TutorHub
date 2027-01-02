import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { fetchSessions } from '@/services/sessionsApi';

jest.mock('@/services/sessionsApi', () => ({ fetchSessions: jest.fn() }));
jest.mock('@/services/bookingsApi', () => ({ fetchBookings: jest.fn().mockResolvedValue([]) }));
jest.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } }, loading: false }),
}));
jest.mock('@react-navigation/native', () => ({ useNavigation: () => ({ navigate: jest.fn() }) }));

const mockedFetch = jest.mocked(fetchSessions);

function renderScreen() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  return render(
    <QueryClientProvider client={client}>
      <SessionsScreen />
    </QueryClientProvider>,
  );
}

describe('SessionsScreen', () => {
  it('shows the sessions from the service', async () => {
    mockedFetch.mockResolvedValue([
      {
        id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming', description: 'Trees',
        day: 'Mon', start_time: '15:00', end_time: '16:30', room: 'Lab 2', lat: 0, lng: 0, seats: 5, color: '#2563EB',
      },
    ]);
    await renderScreen();
    expect(await screen.findByText('Data Structures')).toBeOnTheScreen();
    expect(screen.getByText('1 sessions')).toBeOnTheScreen();
  });

  it('shows an error with Retry when the service fails', async () => {
    mockedFetch.mockRejectedValue(new Error('offline'));
    await renderScreen();
    expect(await screen.findByText(/Could not load sessions/)).toBeOnTheScreen();
    expect(screen.getByText('Retry')).toBeOnTheScreen();
  });
});