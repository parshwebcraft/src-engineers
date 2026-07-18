import { NextResponse } from 'next/server';

export function successResponse(message: string, data?: unknown, status = 200) {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function errorResponse(message: string, status = 400, errors?: unknown) {
  return NextResponse.json(
    { success: false, message, ...(errors ? { errors } : {}) },
    { status }
  );
}

export function unauthorizedResponse(message = 'Unauthorized access') {
  return NextResponse.json({ success: false, message }, { status: 401 });
}

export function forbiddenResponse(message = 'Forbidden') {
  return NextResponse.json({ success: false, message }, { status: 403 });
}

export function notFoundResponse(message = 'Not found') {
  return NextResponse.json({ success: false, message }, { status: 404 });
}
