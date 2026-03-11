import { Search, Calendar, Filter } from 'lucide-react';

interface FilterBarProps {
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  onDateRangeChange?: (range: { from: string; to: string }) => void;
  onStatusChange?: (status: string) => void;
  statusOptions?: { label: string; value: string }[];
}

export function FilterBar({
  searchPlaceholder = 'Search...',
  onSearchChange,
  onDateRangeChange: _onDateRangeChange,
  onStatusChange,
  statusOptions = [],
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface p-3">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="w-full rounded-md border border-border bg-muted py-2 pl-9 pr-3 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
        />
      </div>

      <button className="flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-2 text-sm text-text-secondary hover:bg-border/50 transition-colors">
        <Calendar className="h-4 w-4" />
        <span>Date range</span>
      </button>

      {statusOptions.length > 0 && (
        <select
          onChange={(e) => onStatusChange?.(e.target.value)}
          className="rounded-md border border-border bg-muted px-3 py-2 text-sm text-text-secondary outline-none focus:border-accent transition-colors"
        >
          <option value="">All statuses</option>
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      <button className="flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-2 text-sm text-text-secondary hover:bg-border/50 transition-colors">
        <Filter className="h-4 w-4" />
        <span>More filters</span>
      </button>
    </div>
  );
}
