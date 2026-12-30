import type { CategoryFilter, TutorSession } from '@/types/tutoring';

export function filterSessions(
    sessions: TutorSession[],
    query: string,
    category: CategoryFilter,
): TutorSession[] {
    const text = query.trim().toLowerCase();
    return sessions.filter((s) => {
        const inCategory = category === 'All' || s.category == category;
        const matches =
        s.subject.toLowerCase().includes(text) || s.tutor.toLowerCase().includes(text);
        return inCategory && matches;
    });
}