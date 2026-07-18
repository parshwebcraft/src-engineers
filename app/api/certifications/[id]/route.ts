import { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { successResponse, errorResponse, unauthorizedResponse, notFoundResponse } from '@/lib/api-responses';

interface Params { params: { id: string } }

// PUT — admin only
export async function PUT(req: NextRequest, { params }: Params) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await req.json();
    const updateData: Record<string, unknown> = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.issuer !== undefined) updateData.issuer = body.issuer;
    if (body.year !== undefined) updateData.year = body.year;
    if (body.pdfUrl !== undefined) updateData.pdf_url = body.pdfUrl;
    if (body.imageUrl !== undefined) updateData.image_url = body.imageUrl;

    const { data, error } = await supabaseAdmin
      .from('certifications')
      .update(updateData)
      .eq('id', params.id)
      .select()
      .single();

    if (error) return errorResponse('Failed to update certification', 500);
    return successResponse('Certification updated', data);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}

// DELETE — admin only
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const { error } = await supabaseAdmin.from('certifications').delete().eq('id', params.id);
    if (error) return errorResponse('Failed to delete certification', 500);
    return successResponse('Certification deleted');
  } catch {
    return errorResponse('An error occurred', 500);
  }
}
