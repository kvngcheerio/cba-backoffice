import type { LucideIcon } from 'lucide-react';

export type Permission = string;

export type Role = 'super_admin' | 'admin' | 'operator' | 'viewer' | 'auditor';

export type AuthPhase =
  | 'unauthenticated'
  | 'credentials_verified'
  | 'totp_verified'
  | 'passkey_verified'
  | 'enrolling_totp'
  | 'enrolling_passkey'
  | 'authenticated';

export interface TotpEnrollment {
  secret: string;
  otpauthUri: string;
  verified: boolean;
}

export interface PasskeyCredential {
  id: string;
  label: string;
  createdAt: string;
}

export interface UserEnrollmentStatus {
  totpEnabled: boolean;
  passkeyEnabled: boolean;
  passkeys: PasskeyCredential[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  enrollmentStatus?: UserEnrollmentStatus;
}

export interface NavItem {
  label: string;
  path?: string;
  icon?: LucideIcon;
  permission?: Permission;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface Column<T = unknown> {
  key: string;
  header: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  sortable?: boolean;
  width?: string;
}

export type Environment = 'development' | 'staging' | 'production';
