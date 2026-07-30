import { NextRequest } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';
import { contactSchema } from '@/lib/validators';
import { successResponse, errorResponse } from '@/lib/api-responses';
import { sendContactEmail } from '@/lib/mail';
import { buildContactWhatsAppMessage, generateWhatsAppLink } from '@/lib/whatsapp';
import { COMPANY } from '@/lib/data';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse('Validation failed', 400, parsed.error.flatten());
    }

    const { name, email, phone, subject, message } = parsed.data;

    const id = crypto.randomUUID();

    // 1. Save to database (non-blocking fallback)
    try {
      const { error } = await supabaseAdmin
        .from('contact_messages')
        .insert({ id, name, email, phone, subject: subject || null, message });

      if (error) {
        console.error('[CONTACT] DB insert error:', error);
      }
    } catch (dbError) {
      console.error('[CONTACT] DB connection/query failed:', dbError);
    }

    // 2. Send email notification
    try {
      await sendContactEmail({ name, email, phone, subject: subject || '', message });
    } catch (e) {
      console.error('[CONTACT] Email error:', e);
    }

    // 3. Generate WhatsApp link
    const waMessage = buildContactWhatsAppMessage({ name, email, phone, subject, message });
    const waLink = generateWhatsAppLink(COMPANY.whatsapp, waMessage);

    return successResponse('Message sent successfully', {
      id: id,
      whatsappLink: waLink,
    }, 201);
  } catch (error) {
    console.error('[CONTACT] Route error:', error);
    return errorResponse('An error occurred', 500);
  }
}
