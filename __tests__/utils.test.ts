import type { TutorSession } from '@/types/tutoring';
import { distanceM } from '@/utils/distance';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const make = (extra: Partial<TutorSession>): TutorSession => ({
  id: 1, subject: 'Data Structures', tutor: 'Ana Cruz', category: 'Programming', description: 'Trees',
  day: 'Mon', start_time: '13:00', end_time: '14:30', room: 'Lab 2', lat: 8.4542, lng: 124.6319,
  seats: 5, color: '#2563EB', ...extra,
});

const data = make({});
const calculus = make({ id: 2, subject: 'Calculus 1', tutor: 'Miguel Santos', category: 'Math' });

describe('filterSessions', () => {
  it('matches subject or tutor without regard to case', () => {
    expect(filterSessions([data, calculus], 'MIGUEL', 'All')).toEqual([calculus]);
    expect(filterSessions([data, calculus], 'data', 'All')).toEqual([data]);
  });
  it('combines search and category', () => {
    expect(filterSessions([data, calculus], 'data', 'Math')).toEqual([]);
  });
});

describe('hasConflict', () => {
  it('returns the overlapping session', () => {
    expect(hasConflict(make({ id: 3, start_time: '14:00', end_time: '15:00' }), [data])).toBe(data);
  });
  it('ignores sessions that only touch', () => {
    expect(hasConflict(make({ id: 3, start_time: '14:30', end_time: '16:00' }), [data])).toBeNull();
  });
  it('ignores different days', () => {
    expect(hasConflict(make({ id: 3, day: 'Tue' }), [data])).toBeNull();
  });
  it('returns null for an empty list', () => {
    expect(hasConflict(data, [])).toBeNull();
  });
});

describe('distanceM', () => {
  it('is zero for the same point', () => {
    expect(distanceM(data, data)).toBe(0);
  });
  it('measures 0.001 degrees of latitude as about 111 m', () => {
    const meters = distanceM({ lat: 8, lng: 124 }, { lat: 8.001, lng: 124 });
    expect(meters).toBeGreaterThan(110);
    expect(meters).toBeLessThan(112);
  });
});