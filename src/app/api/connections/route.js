import { NextResponse } from 'next/server';
import { getConnections, saveConnections } from '@/lib/connectionManager';
import { testConnection } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const connections = await getConnections();
  // Never send passwords to client
  const safeConnections = connections.map(({ password, ...rest }) => rest);
  return NextResponse.json({ connections: safeConnections });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, dbType, host, port, database, username, password, _action } = body;

    if (_action === 'test') {
      try {
        const isConnected = await testConnection({ dbType, host, port, database, username, password });
        return NextResponse.json({ success: isConnected });
      } catch (e) {
        return NextResponse.json({ success: false, error: e.message }, { status: 400 });
      }
    }

    if (!name || !host || !database) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const connections = await getConnections();
    const newConnection = {
      id: Date.now(),
      name, dbType, host, port, database, username, password,
      status: 'disconnected',
    };

    connections.push(newConnection);
    await saveConnections(connections);
    
    // Don't send password back
    const { password: _, ...safeConnection } = newConnection;
    return NextResponse.json({ connection: safeConnection }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const id = parseInt(searchParams.get('id'));
  
  const connections = await getConnections();
  const index = connections.findIndex(c => c.id === id);
  if (index === -1) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  
  connections.splice(index, 1);
  await saveConnections(connections);
  return NextResponse.json({ success: true });
}
