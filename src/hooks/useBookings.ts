import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { fetchBookings } from '@/services/bookingsApi';

export function useBookings() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ['bookings', userId],
    queryFn: fetchBookings,
    staleTime: 30_000,
    enabled: Boolean(userId),
  });
}