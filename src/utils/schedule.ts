import type { TutorSession } from '@/types/tutoring';

export function formatSchedule(s: TutorSession): string {
  return `${s.day} ${s.start_time} - ${s.end_time}`;
}