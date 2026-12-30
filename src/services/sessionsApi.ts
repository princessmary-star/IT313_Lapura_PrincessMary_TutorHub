import { sessions } from '@/data/sessions';
import type { TutorSession } from '@/types/tutoring';

export function getSessions(): TutorSession[] {
    return sessions; }