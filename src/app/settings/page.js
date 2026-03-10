'use client';

import { useApp } from '@/lib/store';
import { useState } from 'react';
import { Settings, Database as DatabaseIcon, Globe, Key, Shield, Bell, Plus, Trash2, Check, X, AlertCircle } from 'lucide-react';
import { dbTypes } from '@/lib/mockData';

export default function SettingsPage() {
  const { state, addConnection, removeConnection } = useApp();
  const { connections } = state;
  const [activeTab, setActiveTab] = useState('connections');
  const [showForm, setShowForm] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({ name: '', dbType: 'postgresql', host: '', port: 5432, database: '', username: '', password: '' });

  // Load real connections on mount
  useEffect(() => {
    fetch('/api/connections')
      .then(res => res.json())
      .then(data => {
        if (data.connections) {
          // Sync with global store which is used across app
          // This is a simplified approach; in production, you'd fetch per-page or globally
          // For now we just display the real ones in settings
        }
      })
      .catch(console.error);
  }, []);

  const handleTest = async () => {
    if (!form.host || !form.database) return;
    setTestResult('testing');
    try {
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, _action: 'test' })
      });
      const data = await res.json();
      setTestResult(data.success ? 'success' : 'error');
    } catch {
      setTestResult('error');
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.host || !form.database) return;
    setIsSaving(true);
    try {
      const res = await fetch('/api/connections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        const data = await res.json();
        addConnection({ ...data.connection, color: '#' + Math.floor(Math.random()*16777215).toString(16) });
        setShowForm(false);
        setForm({ name: '', dbType: 'postgresql', host: '', port: 5432, database: '', username: '', password: '' });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (confirm('Are you sure you want to delete this connection?')) {
        await fetch(`/api/connections?id=${id}`, { method: 'DELETE' });
        removeConnection(id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const tabs = [
    { id: 'connections', label: 'Connections', icon: DatabaseIcon },
    { id: 'general', label: 'General', icon: Settings },
    { id: 'api', label: 'API', icon: Key },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="flex h-full animate-fade-in">
      {/* Settings Sidebar */}
      <div className="w-[220px] border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 flex-shrink-0">
        <h2 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider px-2 mb-2">Settings</h2>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors mb-0.5 ${activeTab === tab.id ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]'}`}>
            <tab.icon size={15} className={activeTab === tab.id ? 'text-[var(--color-brand)]' : ''} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeTab === 'connections' && (
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Database Connections</h2>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1">Manage your database connections</p>
              </div>
              <button onClick={() => setShowForm(true)} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] cursor-pointer">
                <Plus size={13} /> New Connection
              </button>
            </div>

            {/* Connection Form */}
            {showForm && (
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 space-y-4 animate-fade-in">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">New Connection</h3>
                  <button onClick={() => { setShowForm(false); setTestResult(null); }} className="p-1 rounded hover:bg-[var(--color-bg-hover)] cursor-pointer"><X size={14} className="text-[var(--color-text-muted)]" /></button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Connection Name</label>
                    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" placeholder="My Database" />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Database Type</label>
                    <select value={form.dbType} onChange={e => { const dt = dbTypes.find(d=>d.value===e.target.value); setForm({...form, dbType: e.target.value, port: dt?.defaultPort || 5432}); }} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none cursor-pointer">
                      {dbTypes.map(dt => <option key={dt.value} value={dt.value}>{dt.icon} {dt.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Host</label>
                    <input value={form.host} onChange={e => setForm({...form, host: e.target.value})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" placeholder="localhost" />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Port</label>
                    <input type="number" value={form.port} onChange={e => setForm({...form, port: parseInt(e.target.value)})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Database</label>
                    <input value={form.database} onChange={e => setForm({...form, database: e.target.value})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" placeholder="my_database" />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Username</label>
                    <input value={form.username} onChange={e => setForm({...form, username: e.target.value})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" placeholder="postgres" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">Password</label>
                    <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" placeholder="••••••••" />
                  </div>
                </div>
                {testResult && (
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs ${testResult === 'success' ? 'bg-green-500/10 text-green-400' : testResult === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
                    {testResult === 'success' && <><Check size={12} /> Connection successful!</>}
                    {testResult === 'error' && <><AlertCircle size={12} /> Connection failed. Check your credentials.</>}
                    {testResult === 'testing' && <><div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" /> Testing connection...</>}
                  </div>
                )}
                <div className="flex items-center gap-2 pt-2">
                  <button onClick={handleTest} disabled={testResult === 'testing' || isSaving} className="px-3 py-1.5 text-xs font-medium bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] rounded-md border border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] cursor-pointer disabled:opacity-50">Test Connection</button>
                  <button onClick={handleSave} disabled={testResult === 'testing' || isSaving} className="px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] cursor-pointer disabled:opacity-50">
                    {isSaving ? 'Saving...' : 'Save Connection'}
                  </button>
                </div>
              </div>
            )}

            {/* Connection List */}
            <div className="space-y-3">
              {connections.map(conn => (
                <div key={conn.id} className="flex items-center justify-between p-4 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-border-hover)] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: conn.color }} />
                    <div>
                      <h4 className="text-sm font-medium text-[var(--color-text-primary)]">{conn.name}</h4>
                      <p className="text-xs text-[var(--color-text-muted)]">{conn.dbType} · {conn.host}:{conn.port} · {conn.database}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${conn.status === 'connected' ? 'bg-green-500/10 text-green-400' : 'bg-[var(--color-bg-surface)] text-[var(--color-text-muted)]'}`}>{conn.status}</span>
                    <button onClick={() => handleDelete(conn.id)} className="p-1.5 rounded hover:bg-[var(--color-bg-hover)] text-[var(--color-text-muted)] hover:text-[var(--color-danger)] cursor-pointer"><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'general' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">General Settings</h2>
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 space-y-4">
              {[
                { label: 'Project Name', value: 'DBPilotStudio', type: 'text' },
                { label: 'Default Schema', value: 'public', type: 'text' },
                { label: 'Query Timeout (ms)', value: '30000', type: 'number' },
                { label: 'Max Rows Per Page', value: '25', type: 'number' },
              ].map(field => (
                <div key={field.label}>
                  <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">{field.label}</label>
                  <input type={field.type} defaultValue={field.value} className="w-full px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand)]" />
                </div>
              ))}
              <button className="px-4 py-2 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] cursor-pointer mt-2">Save Changes</button>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">API Settings</h2>
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 space-y-4">
              <div>
                <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">API URL</label>
                <div className="flex items-center gap-2">
                  <input readOnly value="https://api.dbpilotstudio.com/v1" className="flex-1 px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-muted)] font-mono" />
                  <button className="px-3 py-2 text-xs bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] cursor-pointer">Copy</button>
                </div>
              </div>
              <div>
                <label className="block text-xs text-[var(--color-text-secondary)] mb-1.5">API Key</label>
                <div className="flex items-center gap-2">
                  <input readOnly value="sbp_••••••••••••••••••••" className="flex-1 px-3 py-2 text-sm bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-muted)] font-mono" />
                  <button className="px-3 py-2 text-xs bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] cursor-pointer">Reveal</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">Notifications</h2>
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 space-y-4">
              {['Email notifications for errors', 'Slack webhook notifications', 'Query performance alerts', 'Backup completion alerts'].map(item => (
                <div key={item} className="flex items-center justify-between py-2">
                  <span className="text-sm text-[var(--color-text-primary)]">{item}</span>
                  <div className="w-10 h-5 rounded-full bg-[var(--color-bg-surface)] relative cursor-pointer"><div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-[var(--color-text-muted)]" /></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
