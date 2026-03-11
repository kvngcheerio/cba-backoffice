import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { OtpInput } from '@/components/auth/OtpInput';

export default function TotpVerify() {
  const [code, setCode] = useState('');
  const submitTotp = useAuthStore((s) => s.submitTotp);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const handleChange = (value: string) => {
    setCode(value);
    if (error) clearError();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitTotp(code);
  };

  return (
    <div className="w-full max-w-sm">
      <div className="rounded-lg border border-border bg-surface p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
            <ShieldCheck className="h-6 w-6 text-accent" />
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Two-Factor Authentication</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Enter the 6-digit code from your authenticator app
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <OtpInput value={code} onChange={handleChange} onComplete={submitTotp} />

          {error && (
            <p className="text-center text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={code.length !== 6}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
}
