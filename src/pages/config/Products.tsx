import { PageShell } from '@/components/PageShell';
import { FilterBar } from '@/components/FilterBar';
import { DataTable } from '@/components/DataTable';

const columns = [
  { key: 'id', header: 'Product ID', width: '140px' },
  { key: 'name', header: 'Name' },
  { key: 'category', header: 'Category', width: '140px' },
  { key: 'status', header: 'Status', width: '100px' },
  { key: 'createdAt', header: 'Created', width: '140px' },
];

export default function Products() {
  return (
    <PageShell
      title="Products Configuration"
      breadcrumbs={[
        { label: 'Config' },
        { label: 'Products' },
      ]}
    >
      <div className="space-y-4">
        <FilterBar searchPlaceholder="Search products..." />
        <DataTable columns={columns} data={[]} emptyMessage="No products configured" />
      </div>
    </PageShell>
  );
}
