'use client';

import { useApp } from '@/lib/store';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Table2, Code2, Database, Shield, HardDrive,
  ScrollText, Settings, ChevronLeft, ChevronRight, Zap
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'tables', label: 'Table Editor', icon: Table2, path: '/tables' },
  { id: 'sql', label: 'SQL Editor', icon: Code2, path: '/sql' },
  { id: 'database', label: 'Database', icon: Database, path: '/database' },
  { id: 'auth', label: 'Authentication', icon: Shield, path: '/auth' },
  { id: 'storage', label: 'Storage', icon: HardDrive, path: '/storage' },
  { id: 'logs', label: 'Logs', icon: ScrollText, path: '/logs' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar() {
  const { state, setActivePage, toggleSidebar } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const collapsed = state.sidebarCollapsed;

  const handleNavigation = (item) => {
    setActivePage(item.id);
    router.push(item.path);
  };

  return (
    <aside
      className={`sidebar-transition flex flex-col h-full border-r border-[var(--color-border)] ${collapsed ? 'w-[60px]' : 'w-[240px]'}`}
      style={{ background: 'var(--color-bg-secondary)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-[52px] border-b border-[var(--color-border)]">
        <div className="w-7 h-7 rounded-md bg-[var(--color-brand)] flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-black" />
        </div>
        {!collapsed && (
          <span className="font-semibold text-sm text-[var(--color-text-primary)] truncate animate-fade-in">
            DBPilotStudio
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname?.startsWith(item.path);
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-all duration-150 group cursor-pointer
                ${isActive
                  ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)]'
                }
              `}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                size={18}
                className={`flex-shrink-0 transition-colors ${isActive ? 'text-[var(--color-brand)]' : 'group-hover:text-[var(--color-text-primary)]'}`}
              />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1 h-4 rounded-full bg-[var(--color-brand)]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-[var(--color-border)]">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 px-2.5 py-2 rounded-md text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] transition-all duration-150 cursor-pointer"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
