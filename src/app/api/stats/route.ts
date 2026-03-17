import { NextResponse } from 'next/server';
import { getStats } from '@/lib/data';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const RATE_LIMIT_HEADERS = {
  'X-RateLimit-Limit': '100',
  'X-RateLimit-Remaining': '99',
  'X-RateLimit-Reset': '60',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  try {
    const stats = await getStats();
    return NextResponse.json(stats, {
      headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS },
    });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS } }
    );
  }
}
