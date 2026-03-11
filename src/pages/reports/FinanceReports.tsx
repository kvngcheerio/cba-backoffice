import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Report ID', width: '140px' },
  { key: 'name', header: 'Report Name' },
  { key: 'category', header: 'Category', width: '140px' },
  { key: 'period', header: 'Period', width: '120px' },
  { key: 'generatedAt', header: 'Generated', width: '140px' },
];

export default function FinanceReports() {
  return (
    <PageShell
      title="Finance Reports"
      breadcrumbs={[
        { label: 'Reports', path: '/reports' },
        { label: 'Finance' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search finance reports..." />
        <DataTable columns={columns} data={[]} emptyMessage="No finance reports found" />
      </div>
    </PageShell>
  );
}
