import type { TutorSession } from '@/types/tutoring';

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[],
): TutorSession | null {
  const conflict = bookedSessions.find((b) => 
    b.id !== candidate.id &&
  b.day === candidate.day &&
  candidate.start_time < b.end_time &&
  candidate.end_time > b.start_time);
  return conflict ?? null;
}