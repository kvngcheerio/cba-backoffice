import { PageShell } from '@/components/PageShell';
import { Activity, Users, Wallet, ArrowLeftRight } from 'lucide-react';

function StatCard({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-text-secondary">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-text-primary">{value}</p>
        </div>
        <div className="rounded-lg bg-muted p-2.5">
          <Icon className="h-5 w-5 text-text-secondary" />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <PageShell
      title="Dashboard"
      breadcrumbs={[{ label: 'Dashboard' }]}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Customers" value="—" icon={Users} />
        <StatCard label="Active Accounts" value="—" icon={Wallet} />
        <StatCard label="Transactions Today" value="—" icon={ArrowLeftRight} />
        <StatCard label="System Status" value="—" icon={Activity} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="text-sm font-medium text-text-secondary">Recent Activity</h3>
          <p className="mt-8 text-center text-sm text-text-secondary">No activity data available</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="text-sm font-medium text-text-secondary">Alerts</h3>
          <p className="mt-8 text-center text-sm text-text-secondary">No alerts</p>
        </div>
      </div>
    </PageShell>
  );
}
