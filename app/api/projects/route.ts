import { NextRequest } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { projectSchema } from '@/lib/validators';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-responses';

// GET /api/projects — public, with search, pagination, filters
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search') || '';
    const workType = searchParams.get('workType') || '';
    const location = searchParams.get('location') || '';
    const featured = searchParams.get('featured');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');

    let query = supabase.from('projects').select('*', { count: 'exact' });

    if (search) query = query.ilike('title', `%${search}%`);
    if (workType) query = query.eq('work_type', workType);
    if (location) query = query.eq('location', location);
    if (featured === 'true') query = query.eq('featured', true);

    query = query.order('created_at', { ascending: false }).range((page - 1) * limit, page * limit - 1);

    const { data, error, count } = await query;

    if (error) return errorResponse('Failed to fetch projects', 500);

    return successResponse('Projects fetched', {
      projects: data,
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

// POST /api/projects — admin only
export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) return errorResponse('Validation failed', 400, parsed.error.flatten());

    const { data, error } = await supabaseAdmin
      .from('projects')
      .insert({
        title: parsed.data.title,
        slug: parsed.data.slug,
        location: parsed.data.location,
        project_value: parsed.data.projectValue,
        work_type: parsed.data.workType,
        description: parsed.data.description || null,
        image: parsed.data.image || null,
        gallery_images: parsed.data.galleryImages || [],
        client_name: parsed.data.clientName || null,
        completion_date: parsed.data.completionDate || null,
        featured: parsed.data.featured || false,
      })
      .select()
      .single();

    if (error) return errorResponse('Failed to create project', 500);
    return successResponse('Project created', data, 201);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}
