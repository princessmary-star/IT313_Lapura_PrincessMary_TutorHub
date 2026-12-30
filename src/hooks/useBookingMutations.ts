import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelBooking, checkInBooking, createBooking } from '@/services/bookingsApi';

function useInvalidateBookings() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ['bookings'] });
}

export function useBookSession() {
  const invalidate = useInvalidateBookings();
  return useMutation({ mutationFn: createBooking, onSuccess: invalidate });
}

export function useCancelBooking() {
  const invalidate = useInvalidateBookings();
  return useMutation({ mutationFn: cancelBooking, onSuccess: invalidate });
}

export function useCheckIn() {
  const invalidate = useInvalidateBookings();
  return useMutation({ mutationFn: checkInBooking, onSuccess: invalidate });
}