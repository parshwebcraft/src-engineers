import { NextRequest } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { successResponse, errorResponse, unauthorizedResponse, notFoundResponse } from '@/lib/api-responses';

interface Params { params: { id: string } }

// GET /api/projects/:id — public
export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .or(`id.eq.${params.id},slug.eq.${params.id}`)
      .maybeSingle();

    if (error || !data) return notFoundResponse('Project not found');
    return successResponse('Project fetched', data);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}

// PUT /api/projects/:id — admin only
export async function PUT(req: NextRequest, { params }: Params) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await req.json();
    const updateData: Record<string, unknown> = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.slug !== undefined) updateData.slug = body.slug;
    if (body.location !== undefined) updateData.location = body.location;
    if (body.projectValue !== undefined) updateData.project_value = body.projectValue;
    if (body.workType !== undefined) updateData.work_type = body.workType;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.image !== undefined) updateData.image = body.image;
    if (body.galleryImages !== undefined) updateData.gallery_images = body.galleryImages;
    if (body.clientName !== undefined) updateData.client_name = body.clientName;
    if (body.completionDate !== undefined) updateData.completion_date = body.completionDate;
    if (body.featured !== undefined) updateData.featured = body.featured;

    const { data, error } = await supabaseAdmin
      .from('projects')
      .update(updateData)
      .eq('id', params.id)
      .select()
      .single();

    if (error) return errorResponse('Failed to update project', 500);
    return successResponse('Project updated', data);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}

// DELETE /api/projects/:id — admin only
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const { error } = await supabaseAdmin.from('projects').delete().eq('id', params.id);
    if (error) return errorResponse('Failed to delete project', 500);
    return successResponse('Project deleted');
  } catch {
    return errorResponse('An error occurred', 500);
  }
}
