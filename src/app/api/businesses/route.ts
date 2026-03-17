import { NextRequest, NextResponse } from 'next/server';
import { getBusinesses, BusinessFilters } from '@/lib/data';
import { Category, PrimaryCause } from '@/lib/types';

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
  'X-RateLimit-Limit': '100',
  'X-RateLimit-Remaining': '99',
  'X-RateLimit-Reset': '60',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filters: BusinessFilters = {};

    const yearStart = searchParams.get('yearStart');
    const yearEnd = searchParams.get('yearEnd');
    if (yearStart && yearEnd) {
      const start = parseInt(yearStart, 10);
      const end = parseInt(yearEnd, 10);
      if (isNaN(start) || isNaN(end) || start < 1900 || end > 2100 || start > end) {
        return NextResponse.json(
          { error: 'Invalid year range. Provide valid years between 1900 and 2100.' },
          { status: 400, headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS } }
        );
      }
      filters.yearRange = [start, end];
    }

    const categories = searchParams.get('categories');
    if (categories) {
      filters.categories = sanitizeInput(categories).split(',') as Category[];
    }

    const cause = searchParams.get('cause');
    if (cause) {
      filters.cause = sanitizeInput(cause) as PrimaryCause;
    }

    const search = searchParams.get('search');
    if (search) {
      filters.search = sanitizeInput(search);
    }

    const businesses = await getBusinesses(filters);
    return NextResponse.json(businesses, {
      headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS },
    });
  } catch {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: { ...CORS_HEADERS, ...RATE_LIMIT_HEADERS } }
    );
  }
}
