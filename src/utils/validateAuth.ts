export type AuthErrors = { email?: string; password?: string; confirm?: string };

export function validateAuth(email: string, password: string, confirm?: string): AuthErrors {
  const errors: AuthErrors = {};
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length < 6) errors.password = 'Password must be at least 6 characters.';
  if (confirm !== undefined && confirm !== password) errors.confirm = 'Passwords do not match.';
  return errors;
}