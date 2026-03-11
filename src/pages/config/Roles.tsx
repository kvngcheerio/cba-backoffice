import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Role ID', width: '140px' },
  { key: 'name', header: 'Role Name' },
  { key: 'permissions', header: 'Permissions', width: '100px' },
  { key: 'users', header: 'Users', width: '80px' },
  { key: 'updatedAt', header: 'Updated', width: '140px' },
];

export default function Roles() {
  return (
    <PageShell
      title="Roles Configuration"
      breadcrumbs={[
        { label: 'Config' },
        { label: 'Roles' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search roles..." />
        <DataTable columns={columns} data={[]} emptyMessage="No roles configured" />
      </div>
    </PageShell>
  );
}
