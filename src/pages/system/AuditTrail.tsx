import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'timestamp', header: 'Timestamp', width: '180px' },
  { key: 'actor', header: 'Actor', width: '140px' },
  { key: 'action', header: 'Action', width: '140px' },
  { key: 'resource', header: 'Resource' },
  { key: 'ip', header: 'IP Address', width: '130px' },
];

export default function AuditTrail() {
  return (
    <PageShell
      title="Audit Trail"
      breadcrumbs={[
        { label: 'System' },
        { label: 'Audit' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search audit trail..." />
        <DataTable columns={columns} data={[]} emptyMessage="No audit records found" />
      </div>
    </PageShell>
  );
}
