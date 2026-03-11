import { useCallback } from 'react';
import { useAuthStore } from '@/store/auth';
import { rolePermissions } from '@/config/permissions';
import type { Permission } from '@/types';

export function usePermissions() {
  const user = useAuthStore((state) => state.user);
  const role = user?.role;

  const hasPermission = useCallback(
    (permission: Permission): boolean => {
      if (!role) return false;
      const permissions = rolePermissions[role];
      if (permissions.includes('*')) return true;
      return permissions.includes(permission);
    },
    [role],
  );

  const hasAnyPermission = useCallback(
    (permissions: Permission[]): boolean => {
      return permissions.some((p) => hasPermission(p));
    },
    [hasPermission],
  );

  return { hasPermission, hasAnyPermission, role };
}
