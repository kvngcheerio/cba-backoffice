import { useState } from 'react';
import { Fingerprint } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { EnrollmentProgress } from '@/components/auth/EnrollmentProgress';

export default function PasskeyEnroll() {
  const [label, setLabel] = useState('');
  const registerPasskey = useAuthStore((s) => s.registerPasskey);
  const error = useAuthStore((s) => s.error);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (label.trim()) {
      registerPasskey(label.trim());
    }
  };

  return (
    <div className="w-full max-w-sm">
      <div className="rounded-lg border border-border bg-surface p-8 shadow-sm">
        <EnrollmentProgress currentStep={2} totalSteps={2} labels={['Set up authenticator', 'Register passkey']} />

        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
            <Fingerprint className="h-6 w-6 text-accent" />
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Register a Passkey</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Add a passkey for faster, passwordless sign-in
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-text-primary">
              Device Label
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Work Laptop, iPhone"
              className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          {error && (
            <p className="text-center text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={!label.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Fingerprint className="h-4 w-4" />
            Register Passkey
          </button>

          <p className="text-center text-xs text-text-secondary">
            Your browser will prompt you to verify your identity
          </p>
        </form>
      </div>
    </div>
  );
}
