import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Account ID', width: '140px' },
  { key: 'holder', header: 'Account Holder' },
  { key: 'type', header: 'Type', width: '120px' },
  { key: 'balance', header: 'Balance', width: '140px' },
  { key: 'status', header: 'Status', width: '120px' },
];

export default function AccountsList() {
  return (
    <PageShell
      title="Accounts"
      breadcrumbs={[{ label: 'Accounts' }]}
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search accounts..."
          statusOptions={[
            { label: 'Active', value: 'active' },
            { label: 'Frozen', value: 'frozen' },
            { label: 'Closed', value: 'closed' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No accounts found" />
      </div>
    </PageShell>
  );
}
