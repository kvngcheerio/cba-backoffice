import { useParams } from 'react-router-dom';
import { PageShell } from '@/components/PageShell';

export default function CustomerDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageShell
      title={`Customer ${id}`}
      breadcrumbs={[
        { label: 'Customers', path: '/customers' },
        { label: `Customer ${id}` },
      ]}
    >
      <div className="rounded-lg border border-border bg-surface p-6">
        <p className="text-sm text-text-secondary">Customer detail view — connect to API to populate.</p>
      </div>
    </PageShell>
  );
}
