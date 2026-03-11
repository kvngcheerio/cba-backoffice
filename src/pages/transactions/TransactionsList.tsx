import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Transaction ID', width: '160px' },
  { key: 'type', header: 'Type', width: '100px' },
  { key: 'amount', header: 'Amount', width: '130px' },
  { key: 'from', header: 'From' },
  { key: 'to', header: 'To' },
  { key: 'status', header: 'Status', width: '120px' },
  { key: 'date', header: 'Date', width: '140px' },
];

export default function TransactionsList() {
  return (
    <PageShell
      title="Transactions"
      breadcrumbs={[{ label: 'Transactions' }]}
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search transactions..."
          statusOptions={[
            { label: 'Completed', value: 'completed' },
            { label: 'Pending', value: 'pending' },
            { label: 'Failed', value: 'failed' },
            { label: 'Reversed', value: 'reversed' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No transactions found" />
      </div>
    </PageShell>
  );
}
