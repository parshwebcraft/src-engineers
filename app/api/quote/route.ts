import { NextRequest } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase';
import { quoteSchema } from '@/lib/validators';
import { successResponse, errorResponse } from '@/lib/api-responses';
import { sendQuoteEmail } from '@/lib/mail';
import { buildQuoteWhatsAppMessage, generateWhatsAppLink } from '@/lib/whatsapp';
import { COMPANY } from '@/lib/data';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return errorResponse('Validation failed', 400, parsed.error.flatten());
    }

    const { name, company, phone, email, city, requirement } = parsed.data;

    const id = crypto.randomUUID();

    // 1. Save to database (non-blocking fallback)
    try {
      const { error } = await supabaseAdmin
        .from('quote_requests')
        .insert({ id, name, company: company || null, phone, email, city, requirement });

      if (error) {
        console.error('[QUOTE] DB insert error:', error);
      }
    } catch (dbError) {
      console.error('[QUOTE] DB connection/query failed:', dbError);
    }

    // 2. Send email to company + confirmation to customer
    try {
      await sendQuoteEmail({ name, company: company || '', phone, email, city, requirement });
    } catch (e) {
      console.error('[QUOTE] Email error:', e);
    }

    // 3. Generate WhatsApp link
    const waMessage = buildQuoteWhatsAppMessage({ name, company, phone, email, city, requirement });
    const waLink = generateWhatsAppLink(COMPANY.whatsapp, waMessage);

    return successResponse('Quote submitted successfully', {
      id: id,
      whatsappLink: waLink,
    }, 201);
  } catch (error) {
    console.error('[QUOTE] Route error:', error);
    return errorResponse('An error occurred', 500);
  }
}
