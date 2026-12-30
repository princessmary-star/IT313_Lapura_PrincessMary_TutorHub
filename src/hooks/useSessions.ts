import { getSessions } from '@/services/sessionsApi';

export function useSessions() {
    return { data: getSessions() };
}