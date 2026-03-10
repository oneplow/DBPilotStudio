'use client';

import { useApp } from '@/lib/store';
import { useState, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  Play, Plus, X, Clock, ChevronDown, RotateCcw, Download, Copy, Check
} from 'lucide-react';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export default function SqlPage() {
  const { state, addSqlTab, closeSqlTab, setActiveSqlTab, updateSqlQuery, setQueryResults, addQueryHistory } = useApp();
  const { sqlTabs, activeSqlTab, queryHistory, tables, activeConnection } = state;
  const [showHistory, setShowHistory] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeTab = useMemo(() => sqlTabs.find(t => t.id === activeSqlTab), [sqlTabs, activeSqlTab]);

  const handleEditorChange = useCallback((value) => {
    if (activeTab) {
      updateSqlQuery(activeTab.id, value || '');
    }
  }, [activeTab, updateSqlQuery]);

  const executeQuery = useCallback(async () => {
    if (!activeTab?.query?.trim()) return;
    if (!activeConnection) {
      alert("Please select a database connection first.");
      return;
    }
    
    setIsRunning(true);

    try {
      const query = activeTab.query.trim();
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, connectionId: activeConnection.id })
      });
      
      const results = await res.json();
      
      // Setup the data structure expected by the UI
      const formattedResults = {
        columns: results.columns || [],
        rows: results.rows || [],
        rowCount: results.rowCount || 0,
        duration: results.duration || '0ms',
        status: results.status || 'error',
        error: results.error
      };

      setQueryResults(activeTab.id, formattedResults);
      addQueryHistory({
        id: Date.now(),
        query: activeTab.query,
        executedAt: new Date().toISOString(),
        duration: formattedResults.duration,
        rows: formattedResults.rowCount,
        status: formattedResults.status,
      });
      
    } catch (e) {
      console.error(e);
      setQueryResults(activeTab.id, {
        columns: [], rows: [], rowCount: 0, duration: '0ms', status: 'error', error: e.message
      });
    } finally {
      setIsRunning(false);
    }
  }, [activeTab, activeConnection, setQueryResults, addQueryHistory]);

  const handleCopy = useCallback(() => {
    if (activeTab?.query) {
      navigator.clipboard.writeText(activeTab.query);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [activeTab]);

  const loadFromHistory = useCallback((query) => {
    if (activeTab) {
      updateSqlQuery(activeTab.id, query);
      setShowHistory(false);
    }
  }, [activeTab, updateSqlQuery]);

  return (
    <div className="flex h-full animate-fade-in">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex-shrink-0">
          <div className="flex-1 flex items-center overflow-x-auto">
            {sqlTabs.map(tab => (
              <div
                key={tab.id}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-r border-[var(--color-border)] cursor-pointer transition-colors min-w-[100px]
                  ${activeSqlTab === tab.id
                    ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border-b-2 border-b-[var(--color-brand)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]'
                  }
                `}
                onClick={() => setActiveSqlTab(tab.id)}
              >
                <span className="truncate">{tab.name}</span>
                {sqlTabs.length > 1 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); closeSqlTab(tab.id); }}
                    className="p-0.5 rounded hover:bg-[var(--color-bg-surface)] cursor-pointer"
                  >
                    <X size={10} />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addSqlTab}
              className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-hover)] transition-colors cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>
          <div className="flex items-center gap-1 px-2">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:bg-[var(--color-bg-hover)] cursor-pointer"
              title="Copy query"
            >
              {copied ? <Check size={14} className="text-[var(--color-brand)]" /> : <Copy size={14} />}
            </button>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${showHistory ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)] hover:bg-[var(--color-bg-hover)]'}`}
              title="Query History"
            >
              <Clock size={14} />
            </button>
          </div>
        </div>

        {/* Editor + Toolbar */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center gap-2 px-3 py-2 bg-[var(--color-bg-tertiary)] border-b border-[var(--color-border)] flex-shrink-0">
            <button
              onClick={executeQuery}
              disabled={isRunning || !activeTab?.query?.trim()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isRunning ? (
                <RotateCcw size={13} className="animate-spin" />
              ) : (
                <Play size={13} fill="black" />
              )}
              {isRunning ? 'Running...' : 'Run'}
            </button>
            <span className="text-[10px] text-[var(--color-text-muted)]">⌘ + Enter</span>
          </div>

          {/* Monaco Editor */}
          <div className="flex-[3] min-h-0">
            <MonacoEditor
              height="100%"
              language="sql"
              theme="vs-dark"
              value={activeTab?.query || ''}
              onChange={handleEditorChange}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                lineHeight: 20,
                padding: { top: 12 },
                scrollBeyondLastLine: false,
                wordWrap: 'on',
                automaticLayout: true,
                suggestOnTriggerCharacters: true,
                tabSize: 2,
                renderWhitespace: 'none',
                scrollbar: {
                  verticalScrollbarSize: 6,
                  horizontalScrollbarSize: 6,
                },
              }}
              onMount={(editor, monaco) => {
                // Add Cmd+Enter shortcut
                editor.addAction({
                  id: 'run-query',
                  label: 'Run Query',
                  keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
                  run: () => executeQuery(),
                });

                // Add SQL auto-completion
                monaco.languages.registerCompletionItemProvider('sql', {
                  provideCompletionItems: (model, position) => {
                    const word = model.getWordUntilPosition(position);
                    const range = {
                      startLineNumber: position.lineNumber,
                      endLineNumber: position.lineNumber,
                      startColumn: word.startColumn,
                      endColumn: word.endColumn,
                    };
                    const suggestions = [
                      ...tables.map(t => ({
                        label: t.name,
                        kind: monaco.languages.CompletionItemKind.Class,
                        insertText: t.name,
                        detail: `Table (${t.schema})`,
                        range,
                      })),
                      ...['SELECT', 'FROM', 'WHERE', 'INSERT INTO', 'UPDATE', 'DELETE FROM',
                        'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'ON', 'AND', 'OR',
                        'ORDER BY', 'GROUP BY', 'HAVING', 'LIMIT', 'OFFSET', 'AS',
                        'CREATE TABLE', 'ALTER TABLE', 'DROP TABLE', 'CREATE INDEX',
                        'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'DISTINCT', 'LIKE',
                        'IS NULL', 'IS NOT NULL', 'IN', 'NOT IN', 'EXISTS', 'BETWEEN',
                      ].map(kw => ({
                        label: kw,
                        kind: monaco.languages.CompletionItemKind.Keyword,
                        insertText: kw,
                        range,
                      })),
                    ];
                    return { suggestions };
                  }
                });
              }}
            />
          </div>

          {/* Results Panel */}
          {activeTab?.results && (
            <div className="flex-[2] min-h-0 border-t border-[var(--color-border)] flex flex-col">
              <div className="flex items-center justify-between px-3 py-2 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] flex-shrink-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-[var(--color-text-primary)]">Results</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] bg-[var(--color-bg-surface)] px-2 py-0.5 rounded-full">
                    {activeTab.results.rowCount} rows
                  </span>
                  <span className="text-[10px] text-[var(--color-brand)]">{activeTab.results.duration}</span>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-[var(--color-bg-primary)] p-0">
                {activeTab.results.error ? (
                  <div className="p-4 flex gap-2 text-[var(--color-danger)] text-xs font-mono">
                    <span>Error:</span>
                    <span>{activeTab.results.error}</span>
                  </div>
                ) : (
                  <table className="w-full border-collapse min-w-max">
                    <thead className="sticky top-0 z-10">
                      <tr className="bg-[var(--color-bg-tertiary)]">
                        {activeTab.results.columns.map(col => (
                          <th key={col} className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] border-b border-r border-[var(--color-border)]">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeTab.results.rows.map((row, i) => (
                        <tr key={i} className="hover:bg-[var(--color-bg-hover)] transition-colors">
                          {activeTab.results.columns.map(col => (
                            <td key={col} className="px-3 py-1.5 text-xs text-[var(--color-text-primary)] border-b border-r border-[var(--color-border)] font-mono truncate max-w-[300px]" title={String(row[col])}>
                              {row[col] === null ? <span className="text-[var(--color-text-muted)] italic">NULL</span> : typeof row[col] === 'object' ? JSON.stringify(row[col]) : String(row[col])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* History Sidebar */}
      {showHistory && (
        <div className="w-[280px] border-l border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col flex-shrink-0 animate-slide-in">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-[var(--color-border)]">
            <span className="text-xs font-semibold text-[var(--color-text-primary)]">Query History</span>
            <button onClick={() => setShowHistory(false)} className="p-1 rounded hover:bg-[var(--color-bg-hover)] cursor-pointer">
              <X size={12} className="text-[var(--color-text-muted)]" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            {queryHistory.map(q => (
              <button
                key={q.id}
                onClick={() => loadFromHistory(q.query)}
                className="w-full text-left px-3 py-2.5 border-b border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] transition-colors cursor-pointer"
              >
                <pre className="text-[11px] text-[var(--color-text-secondary)] font-mono truncate mb-1">{q.query}</pre>
                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${q.status === 'success' ? 'bg-[var(--color-brand)]' : 'bg-[var(--color-danger)]'}`} />
                  <span className="text-[10px] text-[var(--color-text-muted)]">{q.duration}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)]">{q.rows} rows</span>
                  <span className="text-[10px] text-[var(--color-text-muted)]">
                    {new Date(q.executedAt).toISOString().replace('T', ' ').substring(0, 19)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
