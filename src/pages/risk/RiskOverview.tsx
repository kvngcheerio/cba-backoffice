import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Alert ID', width: '140px' },
  { key: 'type', header: 'Type', width: '120px' },
  { key: 'entity', header: 'Entity' },
  { key: 'severity', header: 'Severity', width: '100px' },
  { key: 'status', header: 'Status', width: '120px' },
  { key: 'date', header: 'Date', width: '140px' },
];

export default function RiskOverview() {
  return (
    <PageShell
      title="Risk"
      breadcrumbs={[{ label: 'Risk' }]}
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search risk alerts..."
          statusOptions={[
            { label: 'Open', value: 'open' },
            { label: 'Under Review', value: 'review' },
            { label: 'Resolved', value: 'resolved' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No risk alerts found" />
      </div>
    </PageShell>
  );
}
