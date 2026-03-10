'use client';

import { useApp } from '@/lib/store';
import { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Plus, Trash2, Filter, ArrowUpDown, ChevronLeft, ChevronRight,
  Search, MoreVertical, Key, Table2, Edit3, X, Check, Loader2
} from 'lucide-react';

export default function TablesPage() {
  const { state, updateCell, insertRow, deleteRow } = useApp();
  const { activeConnection } = state;
  const [tablesList, setTablesList] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [currentTableData, setCurrentTableData] = useState(null);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [searchTable, setSearchTable] = useState('');
  const [filterColumn, setFilterColumn] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 25;

  // Load table list when connection changes
  useEffect(() => {
    if (!activeConnection) {
      setTablesList([]);
      setSelectedTable(null);
      setCurrentTableData(null);
      return;
    }

    setIsLoadingList(true);
    fetch(`/api/tables?connectionId=${activeConnection.id}`)
      .then(res => res.json())
      .then(data => {
        if (data.tables) setTablesList(data.tables);
      })
      .catch(console.error)
      .finally(() => setIsLoadingList(false));
  }, [activeConnection]);

  // Load table data when a table is selected
  useEffect(() => {
    if (!activeConnection || !selectedTable) {
      setCurrentTableData(null);
      return;
    }

    setIsLoadingData(true);
    fetch(`/api/tables?connectionId=${activeConnection.id}&table=${selectedTable}`)
      .then(res => res.json())
      .then(data => {
        if (data.table) setCurrentTableData(data.table);
      })
      .catch(console.error)
      .finally(() => setIsLoadingData(false));
  }, [activeConnection, selectedTable]);

  const filteredTables = useMemo(() => {
    if (!searchTable) return tablesList;
    return tablesList.filter(t => t.name.toLowerCase().includes(searchTable.toLowerCase()));
  }, [tablesList, searchTable]);

  const processedRows = useMemo(() => {
    if (!currentTableData) return [];
    let rows = [...currentTableData.rows];

    if (filterColumn && filterValue) {
      rows = rows.filter(row => {
        const val = String(row[filterColumn] ?? '').toLowerCase();
        return val.includes(filterValue.toLowerCase());
      });
    }

    if (sortColumn) {
      rows.sort((a, b) => {
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        if (aVal === bVal) return 0;
        if (aVal === null || aVal === undefined) return 1;
        if (bVal === null || bVal === undefined) return -1;
        const cmp = aVal < bVal ? -1 : 1;
        return sortDirection === 'asc' ? cmp : -cmp;
      });
    }

    return rows;
  }, [currentTableData, filterColumn, filterValue, sortColumn, sortDirection]);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return processedRows.slice(start, start + rowsPerPage);
  }, [processedRows, currentPage]);

  const totalPages = Math.ceil(processedRows.length / rowsPerPage);

  const handleCellClick = (rowIndex, column, value) => {
    setEditingCell({ rowIndex: (currentPage - 1) * rowsPerPage + rowIndex, column });
    setEditValue(value === null || value === undefined ? '' : String(value));
  };

  const handleCellSave = () => {
    if (editingCell && currentTableData) {
      updateCell(currentTableData.name, editingCell.rowIndex, editingCell.column, editValue);
      setEditingCell(null);
    }
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const handleInsertRow = () => {
    if (!currentTableData) return;
    const newRow = {};
    currentTableData.columns.forEach(col => {
      if (col.type.includes('uuid')) newRow[col.name] = crypto.randomUUID();
      else if (col.type.includes('serial') || col.type.includes('integer')) newRow[col.name] = currentTableData.rows.length + 1;
      else if (col.type.includes('timestamp') || col.type.includes('date')) newRow[col.name] = new Date().toISOString();
      else if (col.type === 'boolean') newRow[col.name] = false;
      else if (col.type.includes('decimal') || col.type.includes('float')) newRow[col.name] = 0;
      else newRow[col.name] = '';
    });
    insertRow(currentTableData.name, newRow);
  };

  const handleDeleteRow = (rowIndex) => {
    if (!currentTableData) return;
    const absoluteIndex = (currentPage - 1) * rowsPerPage + rowIndex;
    deleteRow(currentTableData.name, absoluteIndex);
  };

  return (
    <div className="flex h-full animate-fade-in">
      {/* Left Panel - Tables List */}
      <div className="w-[240px] border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex flex-col flex-shrink-0">
        <div className="p-3 border-b border-[var(--color-border)]">
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
            <input
              type="text"
              placeholder="Search tables..."
              value={searchTable}
              onChange={(e) => setSearchTable(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)] transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-1">
          {isLoadingList ? (
            <div className="flex justify-center p-4">
              <Loader2 size={16} className="animate-spin text-[var(--color-text-muted)]" />
            </div>
          ) : filteredTables.length === 0 ? (
            <div className="px-4 py-3 text-xs text-[var(--color-text-muted)] text-center">
              No tables found in this connection
            </div>
          ) : (
            filteredTables.map((table) => (
              <button
                key={table.name}
                onClick={() => { setSelectedTable(table.name); setCurrentPage(1); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs cursor-pointer transition-colors
                  ${selectedTable === table.name
                    ? 'bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] hover:text-[var(--color-text-primary)]'
                  }
                `}
              >
                <Table2 size={14} className={selectedTable === table.name ? 'text-[var(--color-brand)]' : ''} />
                <div className="flex-1 text-left line-clamp-1">
                  <span className="font-medium pr-1">{table.name}</span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Panel - Table Data */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedTable && currentTableData ? (
          <>
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex-shrink-0">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">{currentTableData.name}</h2>
                <span className="text-xs text-[var(--color-text-muted)] bg-[var(--color-bg-surface)] px-2 py-0.5 rounded-full">
                  {processedRows.length} rows
                </span>
              </div>
              <div className="flex items-center gap-2">
                {/* Filter */}
                <div className="flex items-center gap-1">
                  <select
                    value={filterColumn}
                    onChange={(e) => setFilterColumn(e.target.value)}
                    className="text-xs bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md px-2 py-1 text-[var(--color-text-secondary)] focus:outline-none"
                  >
                    <option value="">Filter by...</option>
                    {currentTableData.columns.map(col => (
                      <option key={col.name} value={col.name}>{col.name}</option>
                    ))}
                  </select>
                  {filterColumn && (
                    <input
                      type="text"
                      placeholder="Value..."
                      value={filterValue}
                      onChange={(e) => setFilterValue(e.target.value)}
                      className="text-xs bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-md px-2 py-1 w-32 text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-brand)]"
                    />
                  )}
                </div>
                <button
                  onClick={handleInsertRow}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--color-brand)] text-black rounded-md hover:bg-[var(--color-brand-hover)] transition-colors cursor-pointer"
                >
                  <Plus size={13} /> Insert Row
                </button>
              </div>
            </div>

            {/* Data Grid */}
            <div className="flex-1 overflow-auto">
              <table className="w-full border-collapse min-w-max">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-[var(--color-bg-tertiary)]">
                    <th className="w-10 px-3 py-2 text-[10px] text-[var(--color-text-muted)] font-medium text-center border-b border-r border-[var(--color-border)]">#</th>
                    {currentTableData.columns.map(col => (
                      <th
                        key={col.name}
                        className="px-3 py-2 text-left text-xs font-medium text-[var(--color-text-secondary)] border-b border-r border-[var(--color-border)] cursor-pointer hover:bg-[var(--color-bg-hover)] transition-colors min-w-[140px]"
                        onClick={() => handleSort(col.name)}
                      >
                        <div className="flex items-center gap-1.5">
                          {col.isPrimary && <Key size={10} className="text-[var(--color-brand)]" />}
                          <span>{col.name}</span>
                          <span className="text-[10px] text-[var(--color-text-muted)] font-normal">{col.type}</span>
                          {sortColumn === col.name && (
                            <ArrowUpDown size={10} className="text-[var(--color-brand)]" />
                          )}
                        </div>
                      </th>
                    ))}
                    <th className="w-10 px-2 py-2 border-b border-[var(--color-border)]" />
                  </tr>
                </thead>
                <tbody>
                  {paginatedRows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="group hover:bg-[var(--color-bg-hover)] transition-colors">
                      <td className="px-3 py-1.5 text-[10px] text-[var(--color-text-muted)] text-center border-b border-r border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                        {(currentPage - 1) * rowsPerPage + rowIdx + 1}
                      </td>
                      {currentTableData.columns.map(col => {
                        const isEditing = editingCell?.rowIndex === (currentPage - 1) * rowsPerPage + rowIdx && editingCell?.column === col.name;
                        const cellValue = row[col.name];
                        return (
                          <td
                            key={col.name}
                            className={`px-3 py-1.5 text-xs border-b border-r border-[var(--color-border)] table-grid-cell ${isEditing ? 'editing' : ''}`}
                            onDoubleClick={() => handleCellClick(rowIdx, col.name, cellValue)}
                          >
                            {isEditing ? (
                              <div className="flex items-center gap-1">
                                <input
                                  autoFocus
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleCellSave();
                                    if (e.key === 'Escape') handleCellCancel();
                                  }}
                                  className="w-full bg-transparent text-xs text-[var(--color-text-primary)] outline-none"
                                />
                                <button onClick={handleCellSave} className="p-0.5 rounded hover:bg-[var(--color-brand)] cursor-pointer"><Check size={10} /></button>
                                <button onClick={handleCellCancel} className="p-0.5 rounded hover:bg-[var(--color-danger)] cursor-pointer"><X size={10} /></button>
                              </div>
                            ) : (
                              <span className={`${cellValue === null || cellValue === undefined ? 'text-[var(--color-text-muted)] italic' : 'text-[var(--color-text-primary)]'} truncate block max-w-[300px]`}>
                                {cellValue === null || cellValue === undefined ? 'NULL' : typeof cellValue === 'boolean' ? (cellValue ? 'true' : 'false') : String(cellValue)}
                              </span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-2 py-1.5 border-b border-[var(--color-border)] text-center">
                        <button
                          onClick={() => handleDeleteRow(rowIdx)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[var(--color-danger)] text-[var(--color-text-muted)] hover:text-white transition-all cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] flex-shrink-0">
              <span className="text-xs text-[var(--color-text-muted)]">
                Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, processedRows.length)} of {processedRows.length} rows
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="text-xs text-[var(--color-text-secondary)] px-2 min-w-[60px] text-center">
                  Page {currentPage} of {totalPages || 1}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                  className="p-1.5 rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        ) : isLoadingData ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 size={32} className="animate-spin text-[var(--color-text-muted)]" />
          </div>
        ) : !activeConnection ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-3">
              <Table2 size={48} className="mx-auto text-[var(--color-text-muted)]" />
              <p className="text-sm text-[var(--color-text-secondary)]">No Connection Selected</p>
              <p className="text-xs text-[var(--color-text-muted)]">Please select a database from the header menu</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-3">
              <Table2 size={48} className="mx-auto text-[var(--color-text-muted)]" />
              <p className="text-sm text-[var(--color-text-secondary)]">Select a table to view its data</p>
              <p className="text-xs text-[var(--color-text-muted)]">Choose from the list on the left</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
