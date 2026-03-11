import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'timestamp', header: 'Timestamp', width: '180px' },
  { key: 'level', header: 'Level', width: '80px' },
  { key: 'service', header: 'Service', width: '140px' },
  { key: 'message', header: 'Message' },
];

export default function SystemLogs() {
  return (
    <PageShell
      title="System Logs"
      breadcrumbs={[
        { label: 'System' },
        { label: 'Logs' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search logs..."
          statusOptions={[
            { label: 'Error', value: 'error' },
            { label: 'Warning', value: 'warning' },
            { label: 'Info', value: 'info' },
            { label: 'Debug', value: 'debug' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No logs available" />
      </div>
    </PageShell>
  );
}
