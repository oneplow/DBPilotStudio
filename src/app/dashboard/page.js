'use client';

import { useApp } from '@/lib/store';
import StatsCard from '@/components/ui/StatsCard';
import {
  Table2, Rows3, HardDrive, Activity, Clock, Zap, Server, Database
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

import { useState, useEffect } from 'react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-lg px-3 py-2 shadow-lg z-50">
        <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const { state } = useApp();
  const { dashboardStats: fallbackStats, chartData: fallbackChartData, queryHistory, activeConnection } = state;
  const [realStats, setRealStats] = useState(null);
  const [realChartData, setRealChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!activeConnection) {
      setRealStats(null);
      setRealChartData(null);
      return;
    }

    setIsLoading(true);
    fetch(`/api/db-stats?connectionId=${activeConnection.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.stats) setRealStats(data.stats);
        if (data.chartData) setRealChartData(data.chartData);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [activeConnection]);

  const dashboardStats = realStats || fallbackStats;
  const chartData = realChartData || fallbackChartData;

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">Dashboard</h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">Overview of your database performance and activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Tables" value={isLoading ? '...' : dashboardStats.totalTables} icon={Table2} trend={12} color="brand" subtitle="across all schemas" />
        <StatsCard title="Total Rows" value={isLoading ? '...' : Number(dashboardStats.totalRows || 0).toLocaleString()} icon={Rows3} trend={8} color="blue" subtitle="in all tables" />
        <StatsCard title="Database Size" value={isLoading ? '...' : dashboardStats.databaseSize} icon={HardDrive} trend={-3} color="purple" subtitle={`${dashboardStats.storageUsed} used`} />
        <StatsCard title="Active Connections" value={isLoading ? '...' : dashboardStats.activeConnections || 1} icon={Server} color="yellow" subtitle={`${dashboardStats.uptime || '99.9%'} uptime`} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Query Activity Chart */}
        <div className="lg:col-span-2 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Query Activity</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{dashboardStats.recentQueries} queries today</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              <div className="w-2 h-2 rounded-full bg-[var(--color-brand)]" />
              Queries / hour
            </div>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.queryActivity}>
                <defs>
                  <linearGradient id="queryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3ecf8e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3ecf8e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#666' }} axisLine={{ stroke: '#333' }} />
                <YAxis tick={{ fontSize: 11, fill: '#666' }} axisLine={{ stroke: '#333' }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="queries" stroke="#3ecf8e" fill="url(#queryGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Query Types Pie */}
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">Query Types</h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData.queryTypes} dataKey="count" nameKey="type" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4}>
                  {chartData.queryTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {chartData.queryTypes.map((item) => (
              <div key={item.type} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-[var(--color-text-secondary)]">{item.type}</span>
                </div>
                <span className="font-medium text-[var(--color-text-primary)]">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Storage & Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Storage by Table */}
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">Storage by Table</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.storageByTable} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#666' }} axisLine={{ stroke: '#333' }} unit=" MB" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#a0a0a0' }} width={80} axisLine={{ stroke: '#333' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="size" fill="#3ecf8e" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Queries */}
        <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Recent Queries</h3>
            <span className="text-xs text-[var(--color-text-muted)]">Last 24h</span>
          </div>
          <div className="space-y-2 max-h-[220px] overflow-y-auto">
            {queryHistory.slice(0, 6).map((q) => (
              <div key={q.id} className="flex items-start gap-3 p-2.5 rounded-md bg-[var(--color-bg-primary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] transition-colors">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${q.status === 'success' ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-danger)]'}`} />
                <div className="flex-1 min-w-0">
                  <pre className="text-xs text-[var(--color-text-secondary)] font-mono truncate">{q.query}</pre>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] text-[var(--color-text-muted)]">{q.duration}</span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">{q.rows} rows</span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">
                      {new Date(q.executedAt).toISOString().replace('T', ' ').substring(0, 19)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
