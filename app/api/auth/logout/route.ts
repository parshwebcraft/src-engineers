import { NextResponse } from 'next/server';
import { successResponse } from '@/lib/api-responses';

export async function POST() {
  const response = successResponse('Logged out successfully');
  response.cookies.set('admin_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  return response;
}
