import type { Day, TutorSession } from '@/types/tutoring';

export const DAYS: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatSchedule(s: TutorSession): string {
  return `${s.day} ${s.start_time}–${s.end_time}`;
}

export function groupByDay(sessions: TutorSession[]): { title: Day; data: TutorSession[] }[] {
  return DAYS.map((day) => ({
    title: day,
    data: sessions
      .filter((s) => s.day === day)
      .sort((a, b) => a.start_time.localeCompare(b.start_time)),
  })).filter((section) => section.data.length > 0);
}