'use client';

import { useApp } from '@/lib/store';
import { useSession, signOut } from 'next-auth/react';
import { Search, Bell, ChevronDown, LogOut, User, Database } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const { state, setSearchQuery } = useApp();
  const { data: session } = useSession();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showDbSelector, setShowDbSelector] = useState(false);
  const profileRef = useRef(null);
  const dbRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfileMenu(false);
      if (dbRef.current && !dbRef.current.contains(e.target)) setShowDbSelector(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="h-[52px] flex items-center justify-between px-4 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex-shrink-0">
      {/* Left: Project & DB */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-[var(--color-text-primary)]">
          {state.activeConnection?.name || 'My Project'}
        </span>

        {/* DB Selector */}
        <div ref={dbRef} className="relative">
          <button
            onClick={() => setShowDbSelector(!showDbSelector)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors cursor-pointer border border-[var(--color-border)]"
          >
            <Database size={12} />
            <span>{state.activeConnection?.database || 'prod_db'}</span>
            <ChevronDown size={12} />
          </button>
          {showDbSelector && (
            <div className="absolute top-full left-0 mt-1 w-56 bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-lg shadow-xl z-50 py-1 animate-fade-in">
              {state.connections.map((conn) => (
                <button
                  key={conn.id}
                  onClick={() => { setShowDbSelector(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: conn.color }} />
                  <div className="flex flex-col items-start">
                    <span className="font-medium text-xs">{conn.name}</span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">{conn.dbType} • {conn.host}</span>
                  </div>
                  {conn.status === 'connected' && (
                    <span className="ml-auto text-[10px] text-[var(--color-brand)]">●</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            placeholder="Search tables, queries..."
            value={state.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] focus:ring-1 focus:ring-[var(--color-brand)] transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[var(--color-text-muted)] border border-[var(--color-border)] rounded px-1.5 py-0.5 bg-[var(--color-bg-surface)]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-brand)]" />
        </button>

        <div ref={profileRef} className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[var(--color-bg-hover)] transition-colors cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-[var(--color-brand)] flex items-center justify-center text-xs font-semibold text-black overflow-hidden">
              {session?.user?.image ? (
                <img src={session.user.image} alt="" className="w-full h-full object-cover" />
              ) : (
                (session?.user?.name?.[0] || 'U').toUpperCase()
              )}
            </div>
            {session?.user?.name && (
              <span className="text-xs text-[var(--color-text-secondary)] hidden lg:block">{session.user.name}</span>
            )}
            <ChevronDown size={12} className="text-[var(--color-text-muted)]" />
          </button>
          {showProfileMenu && (
            <div className="absolute top-full right-0 mt-1 w-48 bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-lg shadow-xl z-50 py-1 animate-fade-in">
              <div className="px-3 py-2 border-b border-[var(--color-border)]">
                <p className="text-xs font-medium text-[var(--color-text-primary)]">{session?.user?.name || 'Developer'}</p>
                <p className="text-[10px] text-[var(--color-text-muted)]">{session?.user?.email || 'dev@example.com'}</p>
              </div>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] cursor-pointer">
                <User size={14} /> Profile
              </button>
              <button
                onClick={() => signOut()}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-danger)] hover:bg-[var(--color-bg-hover)] cursor-pointer"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
