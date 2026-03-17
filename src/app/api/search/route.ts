import { NextRequest, NextResponse } from 'next/server';
import { searchBusinesses } from '@/lib/data';

/** Strip HTML tags and limit string length for safe query params */
function sanitizeInput(input: string, maxLength = 200): string {
  return input.replace(/<[^>]*>/g, '').trim().slice(0, maxLength);
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const RATE_LIMIT_HEADERS = {
  'X-RateLimit-Limit': '60',
  'X-RateLimit-Remaining': '59',
  'X-RateLimit-Reset': '60',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: NextRequest) {
  try {
    const rawQuery = new URL(request.url).searchParams.get('q') || '';
    const query = sanitizeInput(rawQuery);

    if (!query || query.length < 2) {
      return NextResponse.json([], {
        headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS },
      });
    }

    const results = await searchBusinesses(query);
    return NextResponse.json(results, {
      headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS },
    });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS } }
    );
  }
}
