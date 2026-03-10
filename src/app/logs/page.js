'use client';

import { useApp } from '@/lib/store';
import { useState, useEffect } from 'react';
import { Search, Clock, AlertCircle, CheckCircle, Info, Database, Trash2, RefreshCw, Download } from 'lucide-react';

const typeIcons = {
  query: { icon: Database, cls: 'text-[var(--color-brand)]' },
  insert: { icon: CheckCircle, cls: 'text-blue-400' },
  update: { icon: RefreshCw, cls: 'text-yellow-400' },
  delete: { icon: Trash2, cls: 'text-red-400' },
  error: { icon: AlertCircle, cls: 'text-red-500' },
  schema: { icon: Database, cls: 'text-purple-400' },
  connection: { icon: Info, cls: 'text-blue-300' },
  backup: { icon: Download, cls: 'text-green-400' },
};

const statusColors = {
  success: 'bg-green-500/10 text-green-400',
  error: 'bg-red-500/10 text-red-400',
  info: 'bg-blue-500/10 text-blue-400',
};

export default function LogsPage() {
  const [searchLog, setSearchLog] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isLive, setIsLive] = useState(true);
  const [liveDot, setLiveDot] = useState(true);
  const [logsList, setLogsList] = useState([]);

  useEffect(() => {
    let intervalId;
    const fetchLogs = () => {
      fetch('/api/logs?limit=100')
        .then(res => res.json())
        .then(data => {
          if (data.logs) setLogsList(data.logs);
        })
        .catch(console.error);
    };

    fetchLogs(); // Initial fetch

    if (isLive) {
      intervalId = setInterval(() => {
        setLiveDot(d => !d);
        fetchLogs();
      }, 2000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isLive]);

  const logs = logsList.filter(l => {
    const matchSearch = (l.query || l.message || '').toLowerCase().includes(searchLog.toLowerCase());
    return matchSearch && (filterType === 'all' || l.type === filterType);
  });

  const types = ['all','query','error','schema','connection'];

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">Activity Logs</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">Monitor database activity in real-time</p>
        </div>
        <button onClick={() => setIsLive(!isLive)} className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${isLive ? 'bg-green-500/10 text-green-400 border-green-500/30' : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border-[var(--color-border)]'}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? (liveDot ? 'bg-green-400' : 'bg-green-600') : 'bg-[var(--color-text-muted)]'}`} />
          {isLive ? 'Live' : 'Paused'}
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input type="text" placeholder="Search logs..." value={searchLog} onChange={(e) => setSearchLog(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)]" />
        </div>
        <div className="flex items-center gap-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md p-0.5">
          {types.map(t => (
            <button key={t} onClick={() => setFilterType(t)} className={`px-2.5 py-1 text-[10px] font-medium rounded cursor-pointer capitalize ${filterType === t ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'}`}>{t}</button>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        {logs.map((log) => {
          const ti = typeIcons[log.type] || typeIcons.connection;
          const Icon = ti.icon;
          return (
            <div key={log.id} className="flex items-start gap-3 px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-border-hover)] transition-all">
              <Icon size={12} className={`mt-1 ${ti.cls}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${statusColors[log.status] || statusColors.info}`}>{log.status}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] uppercase font-medium">{log.type}</span>
                </div>
                <pre className="text-xs text-[var(--color-text-primary)] font-mono whitespace-pre-wrap">{log.query || log.message}</pre>
                {log.error && <p className="text-xs text-[var(--color-danger)] mt-1 flex items-center gap-1"><AlertCircle size={10} />{log.error}</p>}
                <div className="flex items-center gap-4 mt-1.5">
                  <span className="text-[10px] text-[var(--color-text-muted)] flex items-center gap-1">
                    <Clock size={10} />
                    {new Date(log.timestamp).toISOString().replace('T', ' ').substring(0, 19)}
                  </span>
                  {log.duration && <span className="text-[10px] text-[var(--color-text-muted)]">Duration: {log.duration}</span>}
                  {log.rows !== undefined && <span className="text-[10px] text-[var(--color-text-muted)]">Rows: {log.rows}</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
