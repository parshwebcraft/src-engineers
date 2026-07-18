import { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getAdminFromRequest } from '@/lib/auth';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-responses';

// GET /api/dashboard/stats — admin only
export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse();

  try {
    const [projects, featuredProjects, quotes, contacts, certs, recentQuotes, recentContacts] = await Promise.all([
      supabaseAdmin.from('projects').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('projects').select('id', { count: 'exact', head: true }).eq('featured', true),
      supabaseAdmin.from('quote_requests').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('contact_messages').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('certifications').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('quote_requests').select('*').order('created_at', { ascending: false }).limit(5),
      supabaseAdmin.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
    ]);

    return successResponse('Dashboard stats', {
      totalProjects: projects.count || 0,
      featuredProjects: featuredProjects.count || 0,
      totalQuotes: quotes.count || 0,
      totalContacts: contacts.count || 0,
      totalCertifications: certs.count || 0,
      newQuotes: quotes.count || 0,
      newContacts: contacts.count || 0,
      recentQuotes: recentQuotes.data || [],
      recentContacts: recentContacts.data || [],
    });
  } catch {
    return errorResponse('Failed to fetch dashboard stats', 500);
  }
}
