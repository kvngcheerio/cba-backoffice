import { PageShell } from '@/components/PageShell';
import { FileBarChart, Scale, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const reportCategories = [
  {
    title: 'Regulatory Reports',
    description: 'Compliance and regulatory filings',
    icon: Scale,
    path: '/reports/regulatory',
  },
  {
    title: 'Finance Reports',
    description: 'Financial statements and reconciliation',
    icon: DollarSign,
    path: '/reports/finance',
  },
];

export default function ReportsOverview() {
  return (
    <PageShell
      title="Reports"
      breadcrumbs={[{ label: 'Reports' }]}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reportCategories.map((cat) => (
          <Link
            key={cat.path}
            to={cat.path}
            className="group rounded-lg border border-border bg-surface p-5 hover:border-accent/30 hover:shadow-sm transition-all"
          >
            <div className="rounded-lg bg-muted p-2.5 w-fit">
              <cat.icon className="h-5 w-5 text-text-secondary group-hover:text-accent transition-colors" />
            </div>
            <h3 className="mt-3 font-medium text-text-primary">{cat.title}</h3>
            <p className="mt-1 text-sm text-text-secondary">{cat.description}</p>
          </Link>
        ))}
        <div className="rounded-lg border border-dashed border-border bg-surface/50 p-5 flex items-center justify-center">
          <div className="text-center">
            <FileBarChart className="mx-auto h-5 w-5 text-text-secondary/40" />
            <p className="mt-2 text-sm text-text-secondary">More reports coming soon</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
