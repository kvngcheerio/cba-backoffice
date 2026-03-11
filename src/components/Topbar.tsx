import { Search, ChevronDown, LogOut, User } from 'lucide-react';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react';
import { useAuthStore } from '@/store/auth';
import { getEnvironment, environmentLabels, environmentColors } from '@/config/environment';

export function Topbar() {
  const { user, logout } = useAuthStore();
  const env = getEnvironment();

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-4 lg:px-6">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full rounded-md border border-border bg-muted py-1.5 pl-9 pr-3 text-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
        />
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${environmentColors[env]}`}
        >
          {environmentLabels[env]}
        </span>

        <Menu as="div" className="relative">
          <MenuButton className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted transition-colors">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white text-xs font-medium">
              {user?.name?.charAt(0).toUpperCase() ?? 'U'}
            </div>
            <span className="hidden text-text-primary sm:block">{user?.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-text-secondary" />
          </MenuButton>

          <MenuItems className="absolute right-0 z-50 mt-1 w-48 rounded-md border border-border bg-surface py-1 shadow-lg focus:outline-none">
            <MenuItem>
              {({ focus }) => (
                <button
                  className={`flex w-full items-center gap-2 px-3 py-2 text-sm ${
                    focus ? 'bg-muted' : ''
                  } text-text-primary`}
                >
                  <User className="h-4 w-4" />
                  Profile
                </button>
              )}
            </MenuItem>
            <MenuItem>
              {({ focus }) => (
                <button
                  onClick={logout}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-sm ${
                    focus ? 'bg-muted' : ''
                  } text-red-600`}
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              )}
            </MenuItem>
          </MenuItems>
        </Menu>
      </div>
    </header>
  );
}
