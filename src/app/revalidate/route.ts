import type { NextRequest } from 'next/server';
import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { responseStatus } from '@/helpers/response-status';

// Xử lý phương thức GET
export async function GET(request: NextRequest) {
  const tags = request.nextUrl.searchParams.get('tag');
  const arrTag = tags?.split(',') ?? [];
  if (arrTag?.length > 0) {
    arrTag.map(tag => revalidateTag(tag?.trim()));
  }
  return NextResponse.json(responseStatus(true));
}
