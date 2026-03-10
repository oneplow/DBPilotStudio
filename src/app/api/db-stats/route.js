import { NextResponse } from 'next/server';
import { getConnectionById } from '@/lib/connectionManager';
import { executeQuery } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const connectionId = searchParams.get('connectionId');

  if (!connectionId) {
    return NextResponse.json({ error: 'Connection ID is required' }, { status: 400 });
  }

  try {
    const connection = await getConnectionById(Number(connectionId));
    if (!connection) {
      return NextResponse.json({ error: 'Connection not found' }, { status: 404 });
    }

    let stats = {
      totalTables: 0,
      totalRows: 0,
      databaseSize: 'Unknown',
      storageUsed: 'Unknown',
      uptime: 'Unknown'
    };

    if (connection.dbType === 'postgresql') {
      // Get table count
      const tableCountResult = await executeQuery(connection, "SELECT count(*) FROM information_schema.tables WHERE table_schema = 'public'");
      stats.totalTables = parseInt(tableCountResult.rows[0]?.count || 0);

      // Get DB Size
      const dbSizeResult = await executeQuery(connection, `SELECT pg_size_pretty(pg_database_size('${connection.database}')) as size`);
      stats.databaseSize = dbSizeResult.rows[0]?.size || 'Unknown';
      stats.storageUsed = stats.databaseSize; // Simplified
      
      // Estimated total rows (very rough estimate for Postgres)
      const rowsResult = await executeQuery(connection, "SELECT sum(n_live_tup) as total_rows FROM pg_stat_user_tables");
      stats.totalRows = parseInt(rowsResult.rows[0]?.total_rows || 0);

    } else if (connection.dbType === 'mysql') {
      // Get table count
      const tableCountResult = await executeQuery(connection, `SELECT count(*) as count FROM information_schema.tables WHERE table_schema = '${connection.database}'`);
      stats.totalTables = parseInt(tableCountResult.rows[0]?.count || 0);

      // Get DB Size & Row Count
      const infoResult = await executeQuery(connection, `SELECT SUM(data_length + index_length) as size, SUM(table_rows) as rows FROM information_schema.tables WHERE table_schema = '${connection.database}'`);
      
      const sizeBytes = infoResult.rows[0]?.size || 0;
      stats.databaseSize = (sizeBytes / (1024 * 1024)).toFixed(2) + ' MB';
      stats.storageUsed = stats.databaseSize;
      stats.totalRows = parseInt(infoResult.rows[0]?.rows || 0);
    }

    // Default mock data for charts since we don't track historical queries yet
    return NextResponse.json({
      stats,
      chartData: {
        queryActivity: [
          { time: '00:00', queries: 120 }, { time: '04:00', queries: 85 },
          { time: '08:00', queries: 450 }, { time: '12:00', queries: 850 },
          { time: '16:00', queries: 620 }, { time: '20:00', queries: 230 },
          { time: '23:59', queries: 180 },
        ],
        queryTypes: [
          { type: 'SELECT', count: 4520, color: '#3ecf8e' },
          { type: 'INSERT', count: 1250, color: '#fdb43f' },
          { type: 'UPDATE', count: 850, color: '#3f99fd' },
          { type: 'DELETE', count: 120, color: '#ed5f5f' },
        ],
        storageByTable: [
          { name: 'users', size: 125 }, { name: 'orders', size: 450 },
          { name: 'products', size: 85 }, { name: 'logs', size: 850 },
          { name: 'sessions', size: 230 },
        ]
      }
    });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
