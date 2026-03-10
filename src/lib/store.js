'use client';

import { createContext, useContext, useReducer, useCallback } from 'react';
import {
  mockTables, mockConnections, mockQueryHistory, mockActivityLogs,
  mockDashboardStats, mockChartData, mockViews, mockFunctions,
  mockTriggers, mockIndexes, mockStorageBuckets, mockStorageFiles,
  mockAuthUsers
} from '@/lib/mockData';

const AppContext = createContext(null);

const initialState = {
  // Sidebar
  sidebarCollapsed: false,
  activePage: 'dashboard',

  // Database
  tables: mockTables,
  views: mockViews,
  functions: mockFunctions,
  triggers: mockTriggers,
  indexes: mockIndexes,
  connections: mockConnections,
  activeConnection: mockConnections[0],
  selectedTable: null,

  // SQL Editor
  sqlTabs: [{ id: 1, name: 'Query 1', query: '-- Write your SQL query here\nSELECT * FROM users LIMIT 50;', results: null }],
  activeSqlTab: 1,
  queryHistory: mockQueryHistory,

  // Dashboard
  dashboardStats: mockDashboardStats,
  chartData: mockChartData,

  // Activity
  activityLogs: mockActivityLogs,

  // Storage
  storageBuckets: mockStorageBuckets,
  storageFiles: mockStorageFiles,
  selectedBucket: null,

  // Auth
  authUsers: mockAuthUsers,

  // UI
  searchQuery: '',
  notifications: [],
  modals: { type: null, data: null },
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_PAGE':
      return { ...state, activePage: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    case 'SELECT_TABLE':
      return { ...state, selectedTable: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_ACTIVE_CONNECTION':
      return { ...state, activeConnection: action.payload };

    // SQL Editor
    case 'ADD_SQL_TAB': {
      const newId = Math.max(...state.sqlTabs.map(t => t.id)) + 1;
      return {
        ...state,
        sqlTabs: [...state.sqlTabs, { id: newId, name: `Query ${newId}`, query: '', results: null }],
        activeSqlTab: newId,
      };
    }
    case 'CLOSE_SQL_TAB': {
      const tabs = state.sqlTabs.filter(t => t.id !== action.payload);
      if (tabs.length === 0) {
        tabs.push({ id: 1, name: 'Query 1', query: '', results: null });
      }
      return {
        ...state,
        sqlTabs: tabs,
        activeSqlTab: state.activeSqlTab === action.payload ? tabs[tabs.length - 1].id : state.activeSqlTab,
      };
    }
    case 'SET_ACTIVE_SQL_TAB':
      return { ...state, activeSqlTab: action.payload };
    case 'UPDATE_SQL_QUERY':
      return {
        ...state,
        sqlTabs: state.sqlTabs.map(t => t.id === action.payload.tabId ? { ...t, query: action.payload.query } : t),
      };
    case 'SET_QUERY_RESULTS':
      return {
        ...state,
        sqlTabs: state.sqlTabs.map(t => t.id === action.payload.tabId ? { ...t, results: action.payload.results } : t),
      };

    // Table operations
    case 'UPDATE_CELL': {
      const { tableName, rowIndex, column, value } = action.payload;
      return {
        ...state,
        tables: state.tables.map(t => {
          if (t.name !== tableName) return t;
          const newRows = [...t.rows];
          newRows[rowIndex] = { ...newRows[rowIndex], [column]: value };
          return { ...t, rows: newRows };
        }),
      };
    }
    case 'INSERT_ROW': {
      const { tableName, row } = action.payload;
      return {
        ...state,
        tables: state.tables.map(t => {
          if (t.name !== tableName) return t;
          return { ...t, rows: [...t.rows, row], rowCount: t.rowCount + 1 };
        }),
      };
    }
    case 'DELETE_ROW': {
      const { tableName: tName, rowIndex: rIdx } = action.payload;
      return {
        ...state,
        tables: state.tables.map(t => {
          if (t.name !== tName) return t;
          const newRows = t.rows.filter((_, i) => i !== rIdx);
          return { ...t, rows: newRows, rowCount: t.rowCount - 1 };
        }),
      };
    }

    // Connections
    case 'ADD_CONNECTION':
      return { ...state, connections: [...state.connections, { ...action.payload, id: state.connections.length + 1 }] };
    case 'REMOVE_CONNECTION':
      return { ...state, connections: state.connections.filter(c => c.id !== action.payload) };

    // Modal
    case 'OPEN_MODAL':
      return { ...state, modals: { type: action.payload.type, data: action.payload.data || null } };
    case 'CLOSE_MODAL':
      return { ...state, modals: { type: null, data: null } };

    // Storage
    case 'SELECT_BUCKET':
      return { ...state, selectedBucket: action.payload };

    // Notifications
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, { id: Date.now(), ...action.payload }] };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) };

    // Add query to history
    case 'ADD_QUERY_HISTORY':
      return { ...state, queryHistory: [action.payload, ...state.queryHistory].slice(0, 50) };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const actions = {
    setActivePage: useCallback((page) => dispatch({ type: 'SET_ACTIVE_PAGE', payload: page }), []),
    toggleSidebar: useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), []),
    selectTable: useCallback((table) => dispatch({ type: 'SELECT_TABLE', payload: table }), []),
    setSearchQuery: useCallback((q) => dispatch({ type: 'SET_SEARCH_QUERY', payload: q }), []),
    setActiveConnection: useCallback((conn) => dispatch({ type: 'SET_ACTIVE_CONNECTION', payload: conn }), []),
    addSqlTab: useCallback(() => dispatch({ type: 'ADD_SQL_TAB' }), []),
    closeSqlTab: useCallback((id) => dispatch({ type: 'CLOSE_SQL_TAB', payload: id }), []),
    setActiveSqlTab: useCallback((id) => dispatch({ type: 'SET_ACTIVE_SQL_TAB', payload: id }), []),
    updateSqlQuery: useCallback((tabId, query) => dispatch({ type: 'UPDATE_SQL_QUERY', payload: { tabId, query } }), []),
    setQueryResults: useCallback((tabId, results) => dispatch({ type: 'SET_QUERY_RESULTS', payload: { tabId, results } }), []),
    updateCell: useCallback((tableName, rowIndex, column, value) => dispatch({ type: 'UPDATE_CELL', payload: { tableName, rowIndex, column, value } }), []),
    insertRow: useCallback((tableName, row) => dispatch({ type: 'INSERT_ROW', payload: { tableName, row } }), []),
    deleteRow: useCallback((tableName, rowIndex) => dispatch({ type: 'DELETE_ROW', payload: { tableName, rowIndex } }), []),
    addConnection: useCallback((conn) => dispatch({ type: 'ADD_CONNECTION', payload: conn }), []),
    removeConnection: useCallback((id) => dispatch({ type: 'REMOVE_CONNECTION', payload: id }), []),
    openModal: useCallback((type, data) => dispatch({ type: 'OPEN_MODAL', payload: { type, data } }), []),
    closeModal: useCallback(() => dispatch({ type: 'CLOSE_MODAL' }), []),
    selectBucket: useCallback((bucket) => dispatch({ type: 'SELECT_BUCKET', payload: bucket }), []),
    addNotification: useCallback((notif) => {
      dispatch({ type: 'ADD_NOTIFICATION', payload: notif });
      setTimeout(() => dispatch({ type: 'REMOVE_NOTIFICATION', payload: notif.id || Date.now() }), 4000);
    }, []),
    addQueryHistory: useCallback((entry) => dispatch({ type: 'ADD_QUERY_HISTORY', payload: entry }), []),
  };

  return (
    <AppContext.Provider value={{ state, ...actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
