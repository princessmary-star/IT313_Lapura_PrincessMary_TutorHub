import { supabase } from '@/services/supabase';
import type { Booking, NewBooking } from '@/types/tutoring';

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase.from('bookings').select('*').order('created_at');
  if (error) throw new Error(error.message);
  return data as Booking[];
}

export async function createBooking(booking: NewBooking): Promise<void> {
  const { error } = await supabase.from('bookings').insert(booking);
  if (error) {
    if (error.code === '23505') throw new Error('You already booked this session.');
    throw new Error('Booking failed. Check your connection and try again.');
  }
}

export async function cancelBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', id);
  if (error) throw new Error('Could not cancel. Check your connection and try again.');
}

export async function checkInBooking(id: number): Promise<void> {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', id);
  if (error) throw new Error('Could not check in. Check your connection and try again.');
}