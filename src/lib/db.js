import { Pool as PgPool } from 'pg';
import mysql from 'mysql2/promise';

// Cache for active connection pools to avoid reconnecting every request
const pools = {
  postgresql: new Map(),
  mysql: new Map()
};

// In-memory logs
export let systemLogs = [];

export function addLog(type, message, details = {}) {
  const logEntry = {
    id: Date.now().toString() + Math.random().toString(36).substring(7),
    timestamp: new Date().toISOString(),
    type,
    message,
    ...details
  };
  systemLogs.unshift(logEntry);
  if (systemLogs.length > 500) systemLogs.pop();
}

function getPoolKey(config) {
  return `${config.host}:${config.port}/${config.database}:${config.username}`;
}

export async function executeQuery(connectionConfig, query, params = []) {
  if (!connectionConfig) throw new Error('No connection configuration provided');

  const { dbType } = connectionConfig;
  const poolKey = getPoolKey(connectionConfig);

  try {
    if (dbType === 'postgresql') {
      let pool = pools.postgresql.get(poolKey);
      if (!pool) {
        pool = new PgPool({
          host: connectionConfig.host,
          port: connectionConfig.port || 5432,
          database: connectionConfig.database,
          user: connectionConfig.username,
          password: connectionConfig.password,
          max: 10,
          idleTimeoutMillis: 30000,
          connectionTimeoutMillis: 5000,
        });
        pools.postgresql.set(poolKey, pool);
      }

      const start = Date.now();
      const result = await pool.query(query, params);
      const duration = Date.now() - start;

      const rowCount = result.rowCount || 0;
      addLog('query', 'Executed PostgreSQL Query', { query, duration: `${duration}ms`, rows: rowCount, status: 'success' });

      return {
        rows: result.rows || [],
        columns: result.fields ? result.fields.map(f => f.name) : [],
        rowCount,
        duration: `${duration}ms`,
        status: 'success'
      };

    } else if (dbType === 'mysql') {
      let pool = pools.mysql.get(poolKey);
      if (!pool) {
        pool = mysql.createPool({
          host: connectionConfig.host,
          port: connectionConfig.port || 3306,
          database: connectionConfig.database,
          user: connectionConfig.username,
          password: connectionConfig.password,
          connectionLimit: 10,
        });
        pools.mysql.set(poolKey, pool);
      }

      const start = Date.now();
      const [rows, fields] = await pool.execute(query, params);
      const duration = Date.now() - start;

      const isSelect = Array.isArray(rows);
      const rowCount = isSelect ? rows.length : (rows.affectedRows || 0);

      addLog('query', 'Executed MySQL Query', { query, duration: `${duration}ms`, rows: rowCount, status: 'success' });
      
      return {
        rows: isSelect ? rows : [{ affectedRows: rows.affectedRows, insertId: rows.insertId }],
        columns: fields ? fields.map(f => f.name) : (isSelect ? [] : ['affectedRows', 'insertId']),
        rowCount,
        duration: `${duration}ms`,
        status: 'success'
      };
    } else {
      throw new Error(`Unsupported database type: ${dbType}`);
    }
  } catch (error) {
    addLog('error', 'Query Error', { query, error: error.message, status: 'error' });
    return {
      error: error.message,
      status: 'error',
      duration: '0ms'
    };
  }
}

export async function testConnection(connectionConfig) {
  const result = await executeQuery(connectionConfig, 'SELECT 1 as test');
  return result.status === 'success';
}

export async function getTables(connectionConfig) {
  const query = connectionConfig.dbType === 'postgresql'
    ? "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name"
    : "SHOW FULL TABLES WHERE Table_type = 'BASE TABLE'";
    
  const result = await executeQuery(connectionConfig, query);
  if (result.status === 'error') throw new Error(result.error);
  
  if (connectionConfig.dbType === 'postgresql') {
    return result.rows.map(r => r.table_name);
  } else {
    // MySQL returns `Tables_in_databaseName` dynamically
    return result.rows.map(r => Object.values(r)[0]);
  }
}

export async function getTableData(connectionConfig, tableName, limit = 50, offset = 0) {
  // Simple injection protection for table names
  if (!/^[a-zA-Z0-9_]+$/.test(tableName)) throw new Error('Invalid table name');
  
  const query = connectionConfig.dbType === 'postgresql'
    ? `SELECT * FROM "${tableName}" LIMIT $1 OFFSET $2`
    : `SELECT * FROM \`${tableName}\` LIMIT ? OFFSET ?`;
    
  return await executeQuery(connectionConfig, query, [limit, offset]);
}
