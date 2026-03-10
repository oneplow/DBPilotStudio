import { NextResponse } from 'next/server';
import { getConnectionById } from '@/lib/connectionManager';
import { executeQuery } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const { query, connectionId } = await request.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    if (!connectionId) {
       return NextResponse.json({ error: 'No active connection specified' }, { status: 400 });
    }

    const connection = await getConnectionById(connectionId);
    if (!connection) {
       return NextResponse.json({ error: 'Connection not found or inactive' }, { status: 404 });
    }

    const result = await executeQuery(connection, query);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Query execution failed', status: 'error' }, { status: 500 });
  }
}
