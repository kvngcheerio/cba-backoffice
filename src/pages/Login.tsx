import { useState } from 'react';
import { useAuthStore } from '@/store/auth';
import { LogIn, Fingerprint } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const submitCredentials = useAuthStore((s) => s.submitCredentials);
  const submitPasskeyLogin = useAuthStore((s) => s.submitPasskeyLogin);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    submitCredentials(email, password);
  };

  return (
    <div className="w-full max-w-sm">
      <div className="rounded-lg border border-border bg-surface p-8 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-text-primary">Backoffice</h1>
          <p className="mt-1 text-sm text-text-secondary">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-text-primary">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@backoffice.local"
              className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-primary">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-md border border-border bg-muted px-3 py-2 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-text-secondary">or</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <button
          type="button"
          onClick={submitPasskeyLogin}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-muted transition-colors"
        >
          <Fingerprint className="h-4 w-4" />
          Sign in with Passkey
        </button>
      </div>
    </div>
  );
}
