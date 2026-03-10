'use client';

import { useApp } from '@/lib/store';
import { useState } from 'react';
import {
  HardDrive, FolderOpen, File, Upload, Trash2, Download, Search,
  Grid3X3, List, Eye, Lock, Globe, MoreVertical, Plus, ArrowLeft
} from 'lucide-react';

export default function StoragePage() {
  const { state, selectBucket } = useApp();
  const { storageBuckets, storageFiles, selectedBucket } = state;
  const [viewMode, setViewMode] = useState('list');
  const [searchFile, setSearchFile] = useState('');

  const currentFiles = selectedBucket
    ? storageFiles.filter(f => f.bucket === selectedBucket.name).filter(f => f.name.toLowerCase().includes(searchFile.toLowerCase()))
    : [];

  const getFileIcon = (type) => {
    if (type.startsWith('image')) return '🖼️';
    if (type.includes('pdf')) return '📄';
    if (type.includes('svg')) return '🎨';
    return '📎';
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {selectedBucket && (
            <button onClick={() => selectBucket(null)} className="p-1.5 rounded-md hover:bg-[var(--color-bg-hover)] cursor-pointer">
              <ArrowLeft size={16} className="text-[var(--color-text-secondary)]" />
            </button>
          )}
          <div>
            <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
              {selectedBucket ? selectedBucket.name : 'Storage'}
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              {selectedBucket ? `${selectedBucket.files} files · ${selectedBucket.size}` : 'Manage your storage buckets and files'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {selectedBucket && (
            <>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[var(--color-text-secondary)] bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md hover:bg-[var(--color-bg-hover)] cursor-pointer">
                <Upload size={13} /> Upload
              </button>
            </>
          )}
          {!selectedBucket && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] cursor-pointer">
              <Plus size={13} /> New Bucket
            </button>
          )}
        </div>
      </div>

      {!selectedBucket ? (
        /* Buckets Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {storageBuckets.map(bucket => (
            <button
              key={bucket.name}
              onClick={() => selectBucket(bucket)}
              className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-5 hover:border-[var(--color-border-hover)] transition-all text-left cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-brand-muted)] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FolderOpen size={20} className="text-[var(--color-brand)]" />
                </div>
                {bucket.isPublic ? (
                  <Globe size={14} className="text-[var(--color-brand)]" />
                ) : (
                  <Lock size={14} className="text-[var(--color-text-muted)]" />
                )}
              </div>
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{bucket.name}</h3>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">{bucket.files} items · {bucket.size}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${bucket.isPublic ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                  {bucket.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* File Browser */
        <>
          {/* Toolbar */}
          <div className="flex items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search files..."
                value={searchFile}
                onChange={(e) => setSearchFile(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] transition-colors"
              />
            </div>
            <div className="flex items-center gap-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-md p-0.5">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded cursor-pointer ${viewMode === 'list' ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}
              >
                <List size={14} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded cursor-pointer ${viewMode === 'grid' ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}`}
              >
                <Grid3X3 size={14} />
              </button>
            </div>
          </div>

          {/* Files */}
          {viewMode === 'list' ? (
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[var(--color-bg-tertiary)] text-xs text-[var(--color-text-secondary)]">
                    <th className="px-4 py-3 text-left font-medium">Name</th>
                    <th className="px-4 py-3 text-left font-medium">Size</th>
                    <th className="px-4 py-3 text-left font-medium">Type</th>
                    <th className="px-4 py-3 text-left font-medium">Last Modified</th>
                    <th className="px-4 py-3 text-center font-medium w-20">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentFiles.map(file => (
                    <tr key={file.name} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-base">{getFileIcon(file.type)}</span>
                          <span className="text-sm text-[var(--color-text-primary)]">{file.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">{file.size}</td>
                      <td className="px-4 py-3 text-xs text-[var(--color-text-muted)] font-mono">{file.type}</td>
                      <td className="px-4 py-3 text-xs text-[var(--color-text-muted)]">
                        {new Date(file.lastModified).toISOString().replace('T', ' ').substring(0, 19)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 rounded hover:bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] cursor-pointer"><Eye size={13} /></button>
                          <button className="p-1.5 rounded hover:bg-[var(--color-bg-surface)] text-[var(--color-text-muted)] cursor-pointer"><Download size={13} /></button>
                          <button className="p-1.5 rounded hover:bg-[var(--color-bg-surface)] text-[var(--color-danger)] cursor-pointer"><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {currentFiles.map(file => (
                <div key={file.name} className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4 hover:border-[var(--color-border-hover)] transition-colors cursor-pointer text-center group">
                  <div className="text-3xl mb-2">{getFileIcon(file.type)}</div>
                  <p className="text-xs font-medium text-[var(--color-text-primary)] truncate">{file.name}</p>
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{file.size}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
