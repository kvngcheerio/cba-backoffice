import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Entry ID', width: '140px' },
  { key: 'type', header: 'Type', width: '120px' },
  { key: 'description', header: 'Description' },
  { key: 'amount', header: 'Amount', width: '130px' },
  { key: 'date', header: 'Date', width: '140px' },
];

export default function LedgerEntries() {
  return (
    <PageShell
      title="Ledger Entries"
      breadcrumbs={[
        { label: 'Ledger', path: '/ledger' },
        { label: 'Entries' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search entries..." />
        <DataTable columns={columns} data={[]} emptyMessage="No entries found" />
      </div>
    </PageShell>
  );
}
