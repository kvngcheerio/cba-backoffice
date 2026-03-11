import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Customer ID', width: '140px' },
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'status', header: 'Status', width: '120px' },
  { key: 'createdAt', header: 'Created', width: '140px' },
];

export default function CustomersList() {
  return (
    <PageShell
      title="Customers"
      breadcrumbs={[{ label: 'Customers' }]}
      actions={
        <button className="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent-hover transition-colors">
          Add Customer
        </button>
      }
    >
      <div className="space-y-4">
        <FilterBar
          searchPlaceholder="Search customers..."
          statusOptions={[
            { label: 'Active', value: 'active' },
            { label: 'Suspended', value: 'suspended' },
            { label: 'Closed', value: 'closed' },
          ]}
        />
        <DataTable columns={columns} data={[]} emptyMessage="No customers found" />
      </div>
    </PageShell>
  );
}
