import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Case ID', width: '140px' },
  { key: 'subject', header: 'Subject' },
  { key: 'assignee', header: 'Assignee', width: '140px' },
  { key: 'priority', header: 'Priority', width: '100px' },
  { key: 'status', header: 'Status', width: '120px' },
  { key: 'opened', header: 'Opened', width: '140px' },
];

export default function RiskCases() {
  return (
    <PageShell
      title="Risk Cases"
      breadcrumbs={[
        { label: 'Risk', path: '/risk' },
        { label: 'Cases' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search cases..."
          statusOptions={[
            { label: 'Open', value: 'open' },
            { label: 'In Progress', value: 'in_progress' },
            { label: 'Closed', value: 'closed' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No cases found" />
      </div>
    </PageShell>
  );
}
