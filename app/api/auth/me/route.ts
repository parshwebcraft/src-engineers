import { NextRequest } from 'next/server';
import { getAdminFromRequest } from '@/lib/auth';
import { successResponse, unauthorizedResponse } from '@/lib/api-responses';

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse('Not authenticated');
  return successResponse('Authenticated', { admin });
}
