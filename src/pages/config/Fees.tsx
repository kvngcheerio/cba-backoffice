import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Fee ID', width: '140px' },
  { key: 'name', header: 'Name' },
  { key: 'type', header: 'Type', width: '120px' },
  { key: 'amount', header: 'Amount', width: '130px' },
  { key: 'appliesTo', header: 'Applies To', width: '150px' },
  { key: 'status', header: 'Status', width: '100px' },
];

export default function Fees() {
  return (
    <PageShell
      title="Fees Configuration"
      breadcrumbs={[
        { label: 'Config' },
        { label: 'Fees' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search fees..." />
        <DataTable columns={columns} data={[]} emptyMessage="No fees configured" />
      </div>
    </PageShell>
  );
}
