import { NextRequest } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { certificationSchema } from '@/lib/validators';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-responses';

// GET — public
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('certifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return errorResponse('Failed to fetch certifications', 500);
    return successResponse('Certifications fetched', data);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}

// POST — admin only
export async function POST(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await req.json();
    const parsed = certificationSchema.safeParse(body);
    if (!parsed.success) return errorResponse('Validation failed', 400, parsed.error.flatten());

    const { data, error } = await supabaseAdmin
      .from('certifications')
      .insert({
        title: parsed.data.title,
        issuer: parsed.data.issuer || null,
        year: parsed.data.year || null,
        pdf_url: parsed.data.pdfUrl || null,
        image_url: parsed.data.imageUrl || null,
      })
      .select()
      .single();

    if (error) return errorResponse('Failed to create certification', 500);
    return successResponse('Certification created', data, 201);
  } catch {
    return errorResponse('An error occurred', 500);
  }
}
