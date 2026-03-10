'use client';

import { useApp } from '@/lib/store';
import { useState, useEffect } from 'react';
import {
  Database, Table2, Eye, FunctionSquare, Zap, List, ChevronRight, ChevronDown,
  Key, Hash, Type, Clock, ToggleLeft, Search, Plus, Settings, Loader2
} from 'lucide-react';
import { columnTypes } from '@/lib/mockData';

const TreeNode = ({ icon: Icon, label, children, defaultOpen = false, badge, color, isLoading }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)] transition-colors cursor-pointer group"
      >
        {isLoading ? (
          <Loader2 size={12} className="animate-spin text-[var(--color-text-muted)]" />
        ) : children ? (
          isOpen ? <ChevronDown size={12} className="text-[var(--color-text-muted)]" /> : <ChevronRight size={12} className="text-[var(--color-text-muted)]" />
        ) : (
          <span className="w-3" />
        )}
        <Icon size={14} style={color ? { color } : undefined} className={!color ? 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)]' : ''} />
        <span className="flex-1 text-left truncate">{label}</span>
        {badge !== undefined && <span className="text-[10px] text-[var(--color-text-muted)] bg-[var(--color-bg-surface)] px-1.5 py-0.5 rounded-full">{badge}</span>}
      </button>
      {isOpen && children && (
        <div className="ml-4 border-l border-[var(--color-border)]">
          {children}
        </div>
      )}
    </div>
  );
};

export default function DatabasePage() {
  const { state } = useApp();
  const { views, functions, triggers, indexes, activeConnection } = state;
  const [tablesList, setTablesList] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  useEffect(() => {
    if (!activeConnection) {
      setTablesList([]);
      setSelectedItem(null);
      return;
    }

    setIsLoading(true);
    fetch(`/api/tables?connectionId=${activeConnection.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.tables) setTablesList(data.tables);
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [activeConnection]);

  const handleSelectItem = (type, item) => {
    if (type === 'table') {
      setIsLoadingDetails(true);
      setSelectedType('table');
      // Fetch full schema details instead of just using the list item
      fetch(`/api/tables?connectionId=${activeConnection.id}&table=${item.name}`)
        .then(res => res.json())
        .then(data => {
          if (data.table) setSelectedItem(data.table);
        })
        .catch(console.error)
        .finally(() => setIsLoadingDetails(false));
    } else {
      setSelectedItem(item);
      setSelectedType(type);
    }
  };

  const getTableIcon = (type) => {
    switch (type) {
      case 'uuid': return <Key size={12} className="text-[var(--color-brand)]" />;
      case 'serial': case 'bigserial': case 'integer': case 'bigint': return <Hash size={12} className="text-blue-400" />;
      case 'boolean': return <ToggleLeft size={12} className="text-yellow-400" />;
      case 'timestamptz': case 'timestamp': case 'date': return <Clock size={12} className="text-purple-400" />;
      default: return <Type size={12} className="text-[var(--color-text-muted)]" />;
    }
  };

  return (
    <div className="flex h-full animate-fade-in">
      {/* Tree View */}
      <div className="w-[280px] border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col flex-shrink-0">
        <div className="p-3 border-b border-[var(--color-border)]">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="text"
              placeholder="Search schema..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-1">
          <TreeNode icon={Database} label="Database" defaultOpen={true} color="#3ecf8e">
            <TreeNode icon={Table2} label="Tables" defaultOpen={true} badge={tablesList.length} isLoading={isLoading}>
              {tablesList.map(table => (
                <button
                  key={table.name}
                  onClick={() => handleSelectItem('table', table)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer transition-colors
                    ${selectedItem?.name === table.name && selectedType === 'table'
                      ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]'
                    }
                  `}
                >
                  <span className="w-3" />
                  <Table2 size={12} className="text-[var(--color-brand)] flex-shrink-0" />
                  <span className="truncate pr-2">{table.name}</span>
                </button>
              ))}
            </TreeNode>
            <TreeNode icon={Eye} label="Views" badge={views.length}>
              {views.map(view => (
                <button
                  key={view.name}
                  onClick={() => handleSelectItem('view', view)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer transition-colors
                    ${selectedItem?.name === view.name && selectedType === 'view'
                      ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]'
                    }
                  `}
                >
                  <span className="w-3" />
                  <Eye size={12} className="text-blue-400 flex-shrink-0" />
                  <span className="truncate">{view.name}</span>
                </button>
              ))}
            </TreeNode>
            <TreeNode icon={FunctionSquare} label="Functions" badge={functions.length}>
              {functions.map(fn => (
                <button
                  key={fn.name}
                  onClick={() => handleSelectItem('function', fn)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer transition-colors text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]`}
                >
                  <span className="w-3" />
                  <FunctionSquare size={12} className="text-yellow-400 flex-shrink-0" />
                  <span className="truncate">{fn.name}</span>
                </button>
              ))}
            </TreeNode>
            <TreeNode icon={Zap} label="Triggers" badge={triggers.length}>
              {triggers.map(trig => (
                <button
                  key={trig.name}
                  onClick={() => handleSelectItem('trigger', trig)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer transition-colors text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]`}
                >
                  <span className="w-3" />
                  <Zap size={12} className="text-orange-400 flex-shrink-0" />
                  <span className="truncate">{trig.name}</span>
                </button>
              ))}
            </TreeNode>
            <TreeNode icon={List} label="Indexes" badge={indexes.length}>
              {indexes.map(idx => (
                <button
                  key={idx.name}
                  onClick={() => handleSelectItem('index', idx)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs cursor-pointer transition-colors text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]`}
                >
                  <span className="w-3" />
                  <List size={12} className="text-purple-400 flex-shrink-0" />
                  <span className="truncate">{idx.name}</span>
                </button>
              ))}
            </TreeNode>
          </TreeNode>
        </div>
      </div>

      {/* Detail Panel */}
      <div className="flex-1 overflow-auto p-6">
        {isLoadingDetails ? (
           <div className="flex items-center justify-center h-full">
             <Loader2 size={32} className="animate-spin text-[var(--color-text-muted)]" />
           </div>
        ) : selectedItem && selectedType === 'table' ? (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{selectedItem.name}</h2>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">Schema: {selectedItem.schema} · {selectedItem.rowCount} rows · {selectedItem.size}</p>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] transition-colors cursor-pointer">
                <Plus size={13} /> Add Column
              </button>
            </div>

            {/* Schema Editor */}
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--color-border)] flex items-center gap-2">
                <Settings size={14} className="text-[var(--color-text-muted)]" />
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">Table Schema</h3>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="bg-[var(--color-bg-tertiary)] text-xs text-[var(--color-text-secondary)]">
                    <th className="px-4 py-2.5 text-left font-medium">Column</th>
                    <th className="px-4 py-2.5 text-left font-medium">Type</th>
                    <th className="px-4 py-2.5 text-center font-medium">Primary</th>
                    <th className="px-4 py-2.5 text-center font-medium">Nullable</th>
                    <th className="px-4 py-2.5 text-left font-medium">Default</th>
                    <th className="px-4 py-2.5 text-left font-medium">Foreign Key</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedItem.columns.map((col, idx) => (
                    <tr key={col.name} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] transition-colors">
                      <td className="px-4 py-2.5 text-xs">
                        <div className="flex items-center gap-2">
                          {getTableIcon(col.type)}
                          <span className="font-medium text-[var(--color-text-primary)]">{col.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <select
                          value={col.type}
                          className="text-xs bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-text-secondary)] focus:outline-none cursor-pointer"
                          onChange={() => {}}
                        >
                          {columnTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <input type="checkbox" checked={col.isPrimary} readOnly className="accent-[var(--color-brand)] cursor-pointer" />
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <input type="checkbox" checked={col.isNullable} readOnly className="accent-[var(--color-brand)] cursor-pointer" />
                      </td>
                      <td className="px-4 py-2.5 text-xs text-[var(--color-text-muted)] font-mono">
                        {col.defaultValue || '—'}
                      </td>
                      <td className="px-4 py-2.5 text-xs">
                        {col.foreignKey ? (
                          <span className="text-[var(--color-info)] bg-blue-500/10 px-2 py-0.5 rounded text-[10px]">
                            → {col.foreignKey.table}.{col.foreignKey.column}
                          </span>
                        ) : (
                          <span className="text-[var(--color-text-muted)]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : selectedItem && selectedType === 'view' ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{selectedItem.name}</h2>
            <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
              <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Definition</h3>
              <pre className="text-sm text-[var(--color-text-primary)] font-mono bg-[var(--color-bg-primary)] p-4 rounded-md overflow-x-auto">{selectedItem.definition}</pre>
            </div>
          </div>
        ) : selectedItem && selectedType === 'function' ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{selectedItem.name}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Language</h3>
                <p className="text-sm text-[var(--color-text-primary)]">{selectedItem.language}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Return Type</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.returnType}</p>
              </div>
              <div className="col-span-2 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Arguments</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.args}</p>
              </div>
            </div>
          </div>
        ) : selectedItem && selectedType === 'trigger' ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{selectedItem.name}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Table</h3>
                <p className="text-sm text-[var(--color-text-primary)]">{selectedItem.table}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Event</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.event}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Timing</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.timing}</p>
              </div>
            </div>
          </div>
        ) : selectedItem && selectedType === 'index' ? (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{selectedItem.name}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Table</h3>
                <p className="text-sm text-[var(--color-text-primary)]">{selectedItem.table}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Type</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.type}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Columns</h3>
                <p className="text-sm text-[var(--color-text-primary)] font-mono">{selectedItem.columns.join(', ')}</p>
              </div>
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-4">
                <h3 className="text-xs font-medium text-[var(--color-text-muted)] mb-2">Size</h3>
                <p className="text-sm text-[var(--color-text-primary)]">{selectedItem.size}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-3">
              <Database size={48} className="mx-auto text-[var(--color-text-muted)]" />
              <p className="text-sm text-[var(--color-text-secondary)]">Select an item to view its details</p>
              <p className="text-xs text-[var(--color-text-muted)]">Browse the schema tree on the left</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
