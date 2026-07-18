import { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-responses';

// GET /api/dashboard/contacts — admin only
export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    let query = supabaseAdmin.from('contact_messages').select('*', { count: 'exact' });
    if (status) query = query.eq('status', status);

    query = query.order('created_at', { ascending: false }).range((page - 1) * limit, page * limit - 1);

    const { data, error, count } = await query;
    if (error) return errorResponse('Failed to fetch messages', 500);

    return successResponse('Messages fetched', {
      messages: data,
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    });
  } catch {
    return errorResponse('An error occurred', 500);
  }
}

export async function PUT(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) return errorResponse('ID and status required', 400);

    const { data, error } = await supabaseAdmin
      .from('contact_messages')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) return errorResponse('Failed to update message', 500);
    return successResponse('Message status updated', data);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}
