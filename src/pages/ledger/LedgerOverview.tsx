import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Entry ID', width: '140px' },
  { key: 'account', header: 'Account' },
  { key: 'debit', header: 'Debit', width: '130px' },
  { key: 'credit', header: 'Credit', width: '130px' },
  { key: 'balance', header: 'Balance', width: '130px' },
  { key: 'date', header: 'Date', width: '140px' },
];

export default function LedgerOverview() {
  return (
    <PageShell
      title="Ledger"
      breadcrumbs={[{ label: 'Ledger' }]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search ledger..." />
        <DataTable columns={columns} data={[]} emptyMessage="No ledger entries found" />
      </div>
    </PageShell>
  );
}
