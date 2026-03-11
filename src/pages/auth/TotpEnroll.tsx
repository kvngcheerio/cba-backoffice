import { useState, useEffect } from 'react';
import { QrCode } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { OtpInput } from '@/components/auth/OtpInput';
import { EnrollmentProgress } from '@/components/auth/EnrollmentProgress';

export default function TotpEnroll() {
  const [code, setCode] = useState('');
  const totpEnrollment = useAuthStore((s) => s.totpEnrollment);
  const beginTotpEnrollment = useAuthStore((s) => s.beginTotpEnrollment);
  const verifyTotpEnrollment = useAuthStore((s) => s.verifyTotpEnrollment);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  useEffect(() => {
    if (!totpEnrollment) {
      beginTotpEnrollment();
    }
  }, [totpEnrollment, beginTotpEnrollment]);

  const handleChange = (value: string) => {
    setCode(value);
    if (error) clearError();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyTotpEnrollment(code);
  };

  return (
    <div className="w-full max-w-sm">
      <div className="rounded-lg border border-border bg-surface p-8 shadow-sm">
        <EnrollmentProgress currentStep={1} totalSteps={2} labels={['Set up authenticator', 'Register passkey']} />

        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
            <QrCode className="h-6 w-6 text-accent" />
          </div>
          <h1 className="text-xl font-semibold text-text-primary">Set Up Authenticator</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Scan the QR code with your authenticator app
          </p>
        </div>

        {/* QR Code placeholder */}
        <div className="mx-auto mb-4 flex h-48 w-48 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted">
          <span className="text-xs text-text-secondary">QR Code Placeholder</span>
        </div>

        {/* Manual secret */}
        {totpEnrollment && (
          <div className="mb-6">
            <p className="mb-1 text-center text-xs text-text-secondary">Or enter this secret manually:</p>
            <div className="rounded-md bg-muted px-3 py-2 text-center font-mono text-sm tracking-wider text-text-primary select-all">
              {totpEnrollment.secret}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <p className="mb-2 text-center text-sm text-text-secondary">
              Enter the code from your authenticator to verify
            </p>
            <OtpInput value={code} onChange={handleChange} onComplete={verifyTotpEnrollment} />
          </div>

          {error && (
            <p className="text-center text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={code.length !== 6}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Verify & Continue
          </button>
        </form>
      </div>
    </div>
  );
}
