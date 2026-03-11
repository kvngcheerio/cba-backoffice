import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import type { BreadcrumbItem } from '@/types';

interface PageShellProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: ReactNode;
  children: ReactNode;
}

export function PageShell({ title, breadcrumbs, actions, children }: PageShellProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-2 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-text-primary">{title}</h1>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}
