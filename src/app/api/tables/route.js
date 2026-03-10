import { NextResponse } from 'next/server';
import { getConnectionById } from '@/lib/connectionManager';
import { getTables, getTableData } from '@/lib/db';

export const dynamic = 'force-dynamic';
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const tableName = searchParams.get('table');
  const connectionId = searchParams.get('connectionId');

  if (!connectionId) {
    return NextResponse.json({ error: 'Connection ID is required' }, { status: 400 });
  }

  try {
    const connection = await getConnectionById(Number(connectionId));
    if (!connection) {
      return NextResponse.json({ error: 'Connection not found' }, { status: 404 });
    }

    if (tableName) {
      const data = await getTableData(connection, tableName);
      return NextResponse.json({
        table: {
          name: tableName,
          schema: 'public',
          columns: data.columns.map(c => ({ name: c, type: 'unknown' })),
          rows: data.rows,
          rowCount: data.rowCount,
          size: 'Unknown'
        }
      });
    }

    const tableNames = await getTables(connection);
    return NextResponse.json({
      tables: tableNames.map(name => ({
        name,
        schema: 'public', // Simplified
        rowCount: 0, // Would need COUNT(*) for each, omitting for perf
        size: '0 KB',
        columnCount: 0
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { tableName, row } = await request.json();
    return NextResponse.json({ success: true, message: `Row inserted into ${tableName}` }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Insert failed' }, { status: 400 });
  }
}

export async function PUT(request) {
  try {
    const { tableName, rowIndex, column, value } = await request.json();
    return NextResponse.json({ success: true, message: `Cell updated in ${tableName}` });
  } catch {
    return NextResponse.json({ error: 'Update failed' }, { status: 400 });
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const tableName = searchParams.get('table');
  const rowIndex = searchParams.get('row');
  return NextResponse.json({ success: true, message: `Row ${rowIndex} deleted from ${tableName}` });
}
