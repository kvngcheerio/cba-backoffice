import { create } from 'zustand';
import type { AuthPhase, TotpEnrollment, User } from '@/types';
import { getPostVerificationPhase } from '@/config/auth-flow';

interface AuthState {
  user: User | null;
  phase: AuthPhase;
  totpEnrollment: TotpEnrollment | null;
  isAuthenticated: boolean;
  error: string | null;

  submitCredentials: (email: string, password: string) => void;
  submitTotp: (code: string) => void;
  submitPasskeyLogin: () => void;
  beginTotpEnrollment: () => void;
  verifyTotpEnrollment: (code: string) => void;
  registerPasskey: (label: string) => void;
  setUser: (user: User) => void;
  logout: () => void;
  clearError: () => void;
}

const STUB_USER: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@backoffice.local',
  role: 'super_admin',
  enrollmentStatus: {
    totpEnabled: false,
    passkeyEnabled: false,
    passkeys: [],
  },
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  phase: 'unauthenticated',
  totpEnrollment: null,
  isAuthenticated: false,
  error: null,

  submitCredentials: (_email: string, _password: string) => {
    // TODO: Replace with real API call
    set({
      user: { ...STUB_USER },
      phase: 'credentials_verified',
      error: null,
    });
  },

  submitTotp: (code: string) => {
    // TODO: Replace with real API verification
    if (code.length !== 6) {
      set({ error: 'Code must be 6 digits' });
      return;
    }

    const { user } = get();
    const nextPhase = getPostVerificationPhase(user?.enrollmentStatus);

    set({
      phase: nextPhase,
      isAuthenticated: nextPhase === 'authenticated',
      error: null,
    });
  },

  submitPasskeyLogin: () => {
    // TODO: Replace with WebAuthn API call
    const user: User = {
      ...STUB_USER,
      enrollmentStatus: {
        totpEnabled: true,
        passkeyEnabled: true,
        passkeys: [{ id: 'pk-1', label: 'My Device', createdAt: new Date().toISOString() }],
      },
    };

    set({
      user,
      phase: 'authenticated',
      isAuthenticated: true,
      error: null,
    });
  },

  beginTotpEnrollment: () => {
    // TODO: Replace with real API call to generate secret
    set({
      totpEnrollment: {
        secret: 'JBSWY3DPEHPK3PXP',
        otpauthUri: 'otpauth://totp/Backoffice:admin@backoffice.local?secret=JBSWY3DPEHPK3PXP&issuer=Backoffice',
        verified: false,
      },
    });
  },

  verifyTotpEnrollment: (code: string) => {
    if (code.length !== 6) {
      set({ error: 'Code must be 6 digits' });
      return;
    }

    // TODO: Replace with real API verification
    const { user } = get();
    const updatedUser: User = {
      ...user!,
      enrollmentStatus: {
        ...user!.enrollmentStatus!,
        totpEnabled: true,
      },
    };

    set({
      user: updatedUser,
      totpEnrollment: { ...get().totpEnrollment!, verified: true },
      phase: 'enrolling_passkey',
      error: null,
    });
  },

  registerPasskey: (label: string) => {
    // TODO: Replace with WebAuthn registration API
    const { user } = get();
    const newPasskey = {
      id: `pk-${Date.now()}`,
      label,
      createdAt: new Date().toISOString(),
    };

    const updatedUser: User = {
      ...user!,
      enrollmentStatus: {
        ...user!.enrollmentStatus!,
        passkeyEnabled: true,
        passkeys: [...(user!.enrollmentStatus?.passkeys ?? []), newPasskey],
      },
    };

    set({
      user: updatedUser,
      phase: 'authenticated',
      isAuthenticated: true,
      error: null,
    });
  },

  setUser: (user) => set({ user, phase: 'authenticated', isAuthenticated: true }),

  logout: () =>
    set({
      user: null,
      phase: 'unauthenticated',
      isAuthenticated: false,
      totpEnrollment: null,
      error: null,
    }),

  clearError: () => set({ error: null }),
}));
