import { useParams } from 'react-router-dom';
import { PageShell } from '@/components/PageShell';

export default function TransactionDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageShell
      title={`Transaction ${id}`}
      breadcrumbs={[
        { label: 'Transactions', path: '/transactions' },
        { label: `Transaction ${id}` },
      ]}
    >
      <div className="rounded-lg border border-border bg-surface p-6">
        <p className="text-sm text-text-secondary">Transaction detail view — connect to API to populate.</p>
      </div>
    </PageShell>
  );
}
