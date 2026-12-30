import { useMemo } from 'react';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';

/** The sessions this student has booked. */
export function useBookedSessions() {
  const { data: sessions } = useSessions();
  const { data: bookings } = useBookings();
  return useMemo(() => {
    const ids = new Set(bookings?.map((b) => b.session_id));
    return (sessions ?? []).filter((s) => ids.has(s.id));
  }, [sessions, bookings]);
}