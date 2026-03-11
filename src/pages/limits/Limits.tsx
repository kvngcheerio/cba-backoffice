import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Limit ID', width: '140px' },
  { key: 'name', header: 'Name' },
  { key: 'type', header: 'Type', width: '120px' },
  { key: 'value', header: 'Value', width: '130px' },
  { key: 'scope', header: 'Scope', width: '120px' },
  { key: 'status', header: 'Status', width: '100px' },
];

export default function Limits() {
  return (
    <PageShell
      title="Limits"
      breadcrumbs={[{ label: 'Limits' }]}
      actions={
        <button className="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors">
          Add Limit
        </button>
      }
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search limits..." />
        <DataTable columns={columns} data={[]} emptyMessage="No limits configured" />
      </div>
    </PageShell>
  );
}
