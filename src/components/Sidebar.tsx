import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, PanelLeftClose, PanelLeft } from 'lucide-react';
import { useSidebarStore } from '@/store/sidebar';
import { usePermissions } from '@/hooks/usePermissions';
import { navigationConfig } from '@/config/navigation';
import type { NavItem } from '@/types';

function SidebarNavItem({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const location = useLocation();
  const { isCollapsed, openSections, toggleSection } = useSidebarStore();
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openSections.includes(item.label);
  const isChildActive = hasChildren && item.children!.some((child) => child.path && location.pathname.startsWith(child.path));

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => toggleSection(item.label)}
          className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
            isChildActive
              ? 'bg-sidebar-active text-white'
              : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
          } ${isCollapsed ? 'justify-center' : ''}`}
        >
          {item.icon && <item.icon className="h-4.5 w-4.5 shrink-0" />}
          {!isCollapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </>
          )}
        </button>
        {!isCollapsed && isOpen && (
          <div className="ml-4 mt-0.5 space-y-0.5 border-l border-slate-600 pl-3">
            {item.children!.map((child) => (
              <SidebarNavItem key={child.label} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (!item.path) return null;

  return (
    <NavLink
      to={item.path}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
          isActive
            ? 'bg-sidebar-active text-white font-medium'
            : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
        } ${isCollapsed ? 'justify-center' : ''}`
      }
    >
      {item.icon && <item.icon className="h-4.5 w-4.5 shrink-0" />}
      {!isCollapsed && <span>{item.label}</span>}
    </NavLink>
  );
}

export function Sidebar() {
  const { isCollapsed, toggle } = useSidebarStore();
  const { hasPermission } = usePermissions();

  return (
    <aside
      className={`flex h-screen flex-col bg-sidebar transition-all duration-200 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex h-14 items-center justify-between border-b border-slate-700 px-3">
        {!isCollapsed && (
          <span className="text-sm font-semibold text-white tracking-wide">Backoffice</span>
        )}
        <button
          onClick={toggle}
          className="rounded-md p-1.5 text-slate-400 hover:bg-sidebar-hover hover:text-white transition-colors"
        >
          {isCollapsed ? <PanelLeft className="h-4.5 w-4.5" /> : <PanelLeftClose className="h-4.5 w-4.5" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-5">
        {navigationConfig.map((section) => {
          const visibleItems = section.items.filter(
            (item) => !item.permission || hasPermission(item.permission),
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.title}>
              {!isCollapsed && (
                <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {section.title}
                </p>
              )}
              <div className="space-y-0.5">
                {visibleItems.map((item) => (
                  <SidebarNavItem key={item.label} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
