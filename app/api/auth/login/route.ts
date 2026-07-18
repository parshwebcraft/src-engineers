import { NextRequest } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { comparePassword, generateToken, getAdminFromRequest } from '@/lib/auth';
import { loginSchema } from '@/lib/validators';
import { successResponse, errorResponse, unauthorizedResponse } from '@/lib/api-responses';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse('Validation failed', 400, parsed.error.flatten());
    }

    const { email, password } = parsed.data;

    const { data: admin, error } = await supabaseAdmin
      .from('admins')
      .select('id, name, email, password_hash, role')
      .eq('email', email)
      .maybeSingle();

    if (error || !admin) {
      return unauthorizedResponse('Invalid email or password');
    }

    const valid = await comparePassword(password, admin.password_hash);
    if (!valid) {
      return unauthorizedResponse('Invalid email or password');
    }

    const token = generateToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const response = successResponse('Login successful', {
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });

    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return response;
  } catch {
    return errorResponse('An error occurred during login', 500);
  }
}

export async function GET(req: NextRequest) {
  const admin = getAdminFromRequest(req);
  if (!admin) return unauthorizedResponse('Not authenticated');
  return successResponse('Authenticated', { admin });
}
