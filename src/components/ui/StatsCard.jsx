'use client';

import { clsx } from 'clsx';

export default function StatsCard({ title, value, subtitle, icon: Icon, trend, color = 'brand' }) {
  const colorMap = {
    brand: 'var(--color-brand)',
    blue: '#3b82f6',
    yellow: '#f59e0b',
    red: '#ef4444',
    purple: '#8b5cf6',
  };

  return (
    <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 hover:border-[var(--color-border-hover)] transition-all duration-200 group">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-[var(--color-text-primary)] tracking-tight">{value}</p>
          {subtitle && (
            <p className="text-xs text-[var(--color-text-secondary)]">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
            style={{ backgroundColor: `${colorMap[color]}15` }}
          >
            <Icon size={20} style={{ color: colorMap[color] }} />
          </div>
        )}
      </div>
      {trend && (
        <div className={clsx('mt-3 flex items-center gap-1 text-xs font-medium', trend > 0 ? 'text-[var(--color-brand)]' : 'text-[var(--color-danger)]')}>
          <span>{trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%</span>
          <span className="text-[var(--color-text-muted)]">vs last week</span>
        </div>
      )}
    </div>
  );
}
