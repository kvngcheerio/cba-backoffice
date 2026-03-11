import { PageShell } from '@/components/PageShell';
import { CheckCircle } from 'lucide-react';

const services = [
  { name: 'API Gateway', status: 'healthy' },
  { name: 'Database', status: 'healthy' },
  { name: 'Cache', status: 'healthy' },
  { name: 'Message Queue', status: 'healthy' },
  { name: 'Storage', status: 'healthy' },
];

export default function HealthCheck() {
  return (
    <PageShell
      title="System Health"
      breadcrumbs={[
        { label: 'System' },
        { label: 'Health' },
      ]}
    >
      <div className="space-y-3">
        {services.map((service) => (
          <div
            key={service.name}
            className="flex items-center justify-between rounded-lg border border-border bg-surface px-5 py-4"
          >
            <span className="text-sm font-medium text-text-primary">{service.name}</span>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm text-text-secondary capitalize">{service.status}</span>
            </div>
          </div>
        ))}
        <p className="pt-2 text-xs text-text-secondary">
          Connect to your health check API to populate real-time service statuses.
        </p>
      </div>
    </PageShell>
  );
}
