import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';

import AppLayout from '@/layouts/AppLayout';
import AuthLayout from '@/layouts/AuthLayout';

const Login = lazy(() => import('@/pages/Login'));
const TotpVerify = lazy(() => import('@/pages/auth/TotpVerify'));
const TotpEnroll = lazy(() => import('@/pages/auth/TotpEnroll'));
const PasskeyEnroll = lazy(() => import('@/pages/auth/PasskeyEnroll'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const CustomersList = lazy(() => import('@/pages/customers/CustomersList'));
const CustomerDetail = lazy(() => import('@/pages/customers/CustomerDetail'));
const AccountsList = lazy(() => import('@/pages/accounts/AccountsList'));
const AccountDetail = lazy(() => import('@/pages/accounts/AccountDetail'));
const TransactionsList = lazy(() => import('@/pages/transactions/TransactionsList'));
const TransactionDetail = lazy(() => import('@/pages/transactions/TransactionDetail'));
const LedgerOverview = lazy(() => import('@/pages/ledger/LedgerOverview'));
const LedgerEntries = lazy(() => import('@/pages/ledger/LedgerEntries'));
const RiskOverview = lazy(() => import('@/pages/risk/RiskOverview'));
const RiskCases = lazy(() => import('@/pages/risk/RiskCases'));
const Limits = lazy(() => import('@/pages/limits/Limits'));
const Fees = lazy(() => import('@/pages/config/Fees'));
const Products = lazy(() => import('@/pages/config/Products'));
const Roles = lazy(() => import('@/pages/config/Roles'));
const ReportsOverview = lazy(() => import('@/pages/reports/ReportsOverview'));
const RegulatoryReports = lazy(() => import('@/pages/reports/RegulatoryReports'));
const FinanceReports = lazy(() => import('@/pages/reports/FinanceReports'));
const SystemLogs = lazy(() => import('@/pages/system/SystemLogs'));
const AuditTrail = lazy(() => import('@/pages/system/AuditTrail'));
const HealthCheck = lazy(() => import('@/pages/system/HealthCheck'));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-accent" />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

function lazy_route(Component: React.LazyExoticComponent<React.ComponentType>) {
  return {
    element: (
      <SuspenseWrapper>
        <Component />
      </SuspenseWrapper>
    ),
  };
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', ...lazy_route(Login) },
      { path: '/auth/totp-verify', ...lazy_route(TotpVerify) },
      { path: '/auth/enroll-totp', ...lazy_route(TotpEnroll) },
      { path: '/auth/enroll-passkey', ...lazy_route(PasskeyEnroll) },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      { path: '/dashboard', ...lazy_route(Dashboard) },

      { path: '/customers', ...lazy_route(CustomersList) },
      { path: '/customers/:id', ...lazy_route(CustomerDetail) },

      { path: '/accounts', ...lazy_route(AccountsList) },
      { path: '/accounts/:id', ...lazy_route(AccountDetail) },

      { path: '/transactions', ...lazy_route(TransactionsList) },
      { path: '/transactions/:id', ...lazy_route(TransactionDetail) },

      { path: '/ledger', ...lazy_route(LedgerOverview) },
      { path: '/ledger/entries', ...lazy_route(LedgerEntries) },

      { path: '/risk', ...lazy_route(RiskOverview) },
      { path: '/risk/cases', ...lazy_route(RiskCases) },

      { path: '/limits', ...lazy_route(Limits) },

      { path: '/config/fees', ...lazy_route(Fees) },
      { path: '/config/products', ...lazy_route(Products) },
      { path: '/config/roles', ...lazy_route(Roles) },

      { path: '/reports', ...lazy_route(ReportsOverview) },
      { path: '/reports/regulatory', ...lazy_route(RegulatoryReports) },
      { path: '/reports/finance', ...lazy_route(FinanceReports) },

      { path: '/system/logs', ...lazy_route(SystemLogs) },
      { path: '/system/audit', ...lazy_route(AuditTrail) },
      { path: '/system/health', ...lazy_route(HealthCheck) },
    ],
  },
]);
