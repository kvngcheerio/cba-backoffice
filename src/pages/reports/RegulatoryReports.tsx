import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Report ID', width: '140px' },
  { key: 'name', header: 'Report Name' },
  { key: 'type', header: 'Type', width: '140px' },
  { key: 'period', header: 'Period', width: '120px' },
  { key: 'status', header: 'Status', width: '120px' },
  { key: 'dueDate', header: 'Due Date', width: '120px' },
];

export default function RegulatoryReports() {
  return (
    <PageShell
      title="Regulatory Reports"
      breadcrumbs={[
        { label: 'Reports', path: '/reports' },
        { label: 'Regulatory' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search regulatory reports..." />
        <DataTable columns={columns} data={[]} emptyMessage="No regulatory reports found" />
      </div>
    </PageShell>
  );
}
