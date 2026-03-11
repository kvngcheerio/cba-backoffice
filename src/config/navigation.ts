import {
  LayoutDashboard,
  Users,
  Wallet,
  ArrowLeftRight,
  BookOpen,
  ShieldAlert,
  Gauge,
  Settings,
  FileBarChart,
  Server,
} from 'lucide-react';
import type { NavSection } from '@/types';

export const navigationConfig: NavSection[] = [
  {
    title: 'Overview',
    items: [
      {
        label: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
        permission: 'dashboard.view',
      },
    ],
  },
  {
    title: 'Operations',
    items: [
      {
        label: 'Customers',
        path: '/customers',
        icon: Users,
        permission: 'customers.view',
      },
      {
        label: 'Accounts',
        path: '/accounts',
        icon: Wallet,
        permission: 'accounts.view',
      },
      {
        label: 'Transactions',
        path: '/transactions',
        icon: ArrowLeftRight,
        permission: 'transactions.view',
      },
    ],
  },
  {
    title: 'Finance',
    items: [
      {
        label: 'Ledger',
        icon: BookOpen,
        permission: 'ledger.view',
        children: [
          { label: 'Overview', path: '/ledger' },
          { label: 'Entries', path: '/ledger/entries' },
        ],
      },
      {
        label: 'Reports',
        icon: FileBarChart,
        permission: 'reports.view',
        children: [
          { label: 'Overview', path: '/reports' },
          { label: 'Regulatory', path: '/reports/regulatory' },
          { label: 'Finance', path: '/reports/finance' },
        ],
      },
    ],
  },
  {
    title: 'Risk & Compliance',
    items: [
      {
        label: 'Risk',
        icon: ShieldAlert,
        permission: 'risk.view',
        children: [
          { label: 'Overview', path: '/risk' },
          { label: 'Cases', path: '/risk/cases' },
        ],
      },
      {
        label: 'Limits',
        path: '/limits',
        icon: Gauge,
        permission: 'limits.view',
      },
    ],
  },
  {
    title: 'Configuration',
    items: [
      {
        label: 'Config',
        icon: Settings,
        permission: 'config.view',
        children: [
          { label: 'Fees', path: '/config/fees' },
          { label: 'Products', path: '/config/products' },
          { label: 'Roles', path: '/config/roles' },
        ],
      },
    ],
  },
  {
    title: 'System',
    items: [
      {
        label: 'System',
        icon: Server,
        permission: 'system.view',
        children: [
          { label: 'Logs', path: '/system/logs' },
          { label: 'Audit', path: '/system/audit' },
          { label: 'Health', path: '/system/health' },
        ],
      },
    ],
  },
];
