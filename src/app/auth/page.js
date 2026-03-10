'use client';

import { useApp } from '@/lib/store';
import { useState } from 'react';
import {
  Shield, Users, Mail, Github, Chrome, Clock, MoreVertical,
  Search, Plus, Ban, CheckCircle, Key, Settings, Filter
} from 'lucide-react';

export default function AuthPage() {
  const { state } = useApp();
  const { authUsers } = state;
  const [activeTab, setActiveTab] = useState('users');
  const [searchUser, setSearchUser] = useState('');

  const filteredUsers = authUsers.filter(u =>
    u.email.toLowerCase().includes(searchUser.toLowerCase())
  );

  const providers = [
    { name: 'Email', icon: Mail, enabled: true, users: authUsers.filter(u => u.provider === 'email').length },
    { name: 'Google', icon: Chrome, enabled: true, users: authUsers.filter(u => u.provider === 'google').length },
    { name: 'GitHub', icon: Github, enabled: false, users: authUsers.filter(u => u.provider === 'github').length },
  ];

  const getProviderIcon = (provider) => {
    switch (provider) {
      case 'google': return <Chrome size={14} className="text-blue-400" />;
      case 'github': return <Github size={14} className="text-[var(--color-text-primary)]" />;
      default: return <Mail size={14} className="text-[var(--color-text-muted)]" />;
    }
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">Authentication</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">Manage users and authentication providers</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] transition-colors cursor-pointer">
          <Plus size={13} /> Add User
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-[var(--color-border)]">
        {[{ id: 'users', label: 'Users', icon: Users }, { id: 'providers', label: 'Providers', icon: Key }, { id: 'settings', label: 'Settings', icon: Settings }].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-1 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer
              ${activeTab === tab.id
                ? 'text-[var(--color-text-primary)] border-[var(--color-brand)]'
                : 'text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text-primary)]'
              }
            `}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'users' && (
        <>
          {/* Search & Filter */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search by email..."
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] transition-colors"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 text-xs text-[var(--color-text-secondary)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md hover:bg-[var(--color-bg-hover)] cursor-pointer">
              <Filter size={13} /> Filters
            </button>
          </div>

          {/* Users Table */}
          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--color-bg-tertiary)] text-xs text-[var(--color-text-secondary)]">
                  <th className="px-4 py-3 text-left font-medium">User</th>
                  <th className="px-4 py-3 text-left font-medium">Provider</th>
                  <th className="px-4 py-3 text-left font-medium">Created</th>
                  <th className="px-4 py-3 text-left font-medium">Last Sign In</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-center font-medium w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[var(--color-bg-surface)] flex items-center justify-center text-xs font-medium text-[var(--color-text-primary)]">
                          {user.email[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--color-text-primary)]">{user.email}</p>
                          <p className="text-[10px] text-[var(--color-text-muted)] font-mono">{user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        {getProviderIcon(user.provider)}
                        <span className="text-xs text-[var(--color-text-secondary)] capitalize">{user.provider}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">
                      {new Date(user.createdAt).toISOString().split('T')[0]}
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">
                      {new Date(user.lastSignIn).toISOString().replace('T', ' ').substring(0, 19)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium
                        ${user.status === 'active'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-red-500/10 text-red-400'
                        }
                      `}>
                        {user.status === 'active' ? <CheckCircle size={10} /> : <Ban size={10} />}
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button className="p-1.5 rounded hover:bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] cursor-pointer">
                        <MoreVertical size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'providers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {providers.map(provider => (
            <div key={provider.name} className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 hover:border-[var(--color-border-hover)] transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-surface)] flex items-center justify-center">
                    <provider.icon size={20} className="text-[var(--color-text-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{provider.name}</h3>
                    <p className="text-[10px] text-[var(--color-text-muted)]">{provider.users} users</p>
                  </div>
                </div>
                <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${provider.enabled ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-bg-surface)]'}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${provider.enabled ? 'left-5' : 'left-0.5'}`} />
                </div>
              </div>
              <p className="text-xs text-[var(--color-text-muted)]">
                {provider.enabled ? 'Provider is active and accepting sign-ins' : 'Provider is disabled'}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="max-w-2xl space-y-6">
          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">General Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--color-text-primary)]">Enable email confirmations</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Require email verification for new sign ups</p>
                </div>
                <div className="w-10 h-5 rounded-full bg-[var(--color-brand)] relative cursor-pointer">
                  <div className="absolute top-0.5 left-5 w-4 h-4 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[var(--color-text-primary)]">Enable sign ups</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Allow new users to sign up</p>
                </div>
                <div className="w-10 h-5 rounded-full bg-[var(--color-brand)] relative cursor-pointer">
                  <div className="absolute top-0.5 left-5 w-4 h-4 rounded-full bg-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
