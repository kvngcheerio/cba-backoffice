import type { Environment } from '@/types';

export function getEnvironment(): Environment {
  const env = import.meta.env.VITE_APP_ENV as string | undefined;
  if (env === 'production') return 'production';
  if (env === 'staging') return 'staging';
  return 'development';
}

export const environmentLabels: Record<Environment, string> = {
  development: 'DEV',
  staging: 'STAGING',
  production: 'PROD',
};

export const environmentColors: Record<Environment, string> = {
  development: 'bg-amber-100 text-amber-800',
  staging: 'bg-blue-100 text-blue-800',
  production: 'bg-green-100 text-green-800',
};
