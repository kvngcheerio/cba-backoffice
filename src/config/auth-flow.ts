import type { AuthPhase, UserEnrollmentStatus } from '@/types';

export const PHASE_ROUTES: Record<AuthPhase, string> = {
  unauthenticated: '/login',
  credentials_verified: '/auth/totp-verify',
  totp_verified: '/dashboard',
  passkey_verified: '/dashboard',
  enrolling_totp: '/auth/enroll-totp',
  enrolling_passkey: '/auth/enroll-passkey',
  authenticated: '/dashboard',
};

export const AUTH_LAYOUT_PHASES: AuthPhase[] = [
  'unauthenticated',
  'credentials_verified',
  'enrolling_totp',
  'enrolling_passkey',
];

export function needsEnrollment(status?: UserEnrollmentStatus): boolean {
  if (!status) return true;
  return !status.totpEnabled || !status.passkeyEnabled;
}

export function getPostVerificationPhase(status?: UserEnrollmentStatus): AuthPhase {
  if (!status || !status.totpEnabled) return 'enrolling_totp';
  if (!status.passkeyEnabled) return 'enrolling_passkey';
  return 'authenticated';
}
