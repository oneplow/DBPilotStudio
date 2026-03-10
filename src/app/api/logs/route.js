import { NextResponse } from 'next/server';
import { systemLogs } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const limit = parseInt(searchParams.get('limit') || '50');

  let logs = [...systemLogs];
  if (type && type !== 'all') {
    logs = logs.filter(l => l.type === type);
  }

  return NextResponse.json({
    logs: logs.slice(0, limit),
    total: logs.length,
  });
}
