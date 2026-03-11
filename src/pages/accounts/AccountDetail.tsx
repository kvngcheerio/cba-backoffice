import { useParams } from 'react-router-dom';
import { PageShell } from '@/components/PageShell';

export default function AccountDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <PageShell
      title={`Account ${id}`}
      breadcrumbs={[
        { label: 'Accounts', path: '/accounts' },
        { label: `Account ${id}` },
      ]}
    >
      <div className="rounded-lg border border-border bg-surface p-6">
        <p className="text-sm text-text-secondary">Account detail view — connect to API to populate.</p>
      </div>
    </PageShell>
  );
}
