import type { AuthError } from '@supabase/supabase-js';
import { supabase } from '@/services/supabase';

function friendly(error: AuthError): Error {
  switch (error.code) {
    case 'invalid_credentials':
      return new Error('Wrong email or password.');
    case 'user_already_exists':
    case 'email_exists':
      return new Error('That email already has an account.');
    case 'email_not_confirmed':
      return new Error('Confirm your email first, then log in.');
    case 'over_request_rate_limit':
    case 'over_email_send_rate_limit':
      return new Error('Too many tries. Wait a minute and try again.');
    default:
      return new Error('Something went wrong. Check your connection and try again.');
  }
}

export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw friendly(error);
}

export async function signUp(email: string, password: string): Promise<boolean> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw friendly(error);
  return data.session !== null;
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw friendly(error);
}