import nodemailer from 'nodemailer';

const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const COMPANY_EMAIL = process.env.COMPANY_EMAIL || 'srsengineers5262@gmail.com';
const SENDER_EMAIL = process.env.SENDER_EMAIL || 'onboarding@resend.dev';

// SMTP Configuration for bypassing Resend/Domain verification
const SMTP_HOST = process.env.SMTP_HOST || '';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
const SMTP_SECURE = process.env.SMTP_SECURE === 'true'; // true for port 465, false for 587
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';

async function sendViaResend(to: string, subject: string, html: string, replyTo?: string): Promise<boolean> {
  // 1. Direct SMTP Delivery (If configured)
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: SMTP_SECURE,
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: `SRS Engineers Website <${SMTP_USER}>`,
        to,
        subject,
        html,
        replyTo: replyTo || SMTP_USER,
      });

      console.log('[SMTP] Email sent successfully, MessageID:', info.messageId);
      return true;
    } catch (error) {
      console.error('[SMTP] Failed to send email:', error);
      return false;
    }
  }

  // 2. Resend Delivery Fallback
  if (!RESEND_API_KEY || RESEND_API_KEY.startsWith('re_mock_')) {
    // Mock Mode
    console.log('\n================ MOCK RESEND EMAIL SENT (DEVELOPMENT) ================');
    console.log(`[RESEND] To: ${to}`);
    console.log(`[RESEND] Subject: ${subject}`);
    console.log('======================================================================\n');
    return true;
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `SRS Engineers Website <${SENDER_EMAIL}>`,
        to: [to],
        subject,
        html,
        reply_to: replyTo || SENDER_EMAIL,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[RESEND] API error:', errText);
      return false;
    }

    const resData = await res.json();
    console.log('[RESEND] Email sent via API, ID:', resData.id);
    return true;
  } catch (error) {
    console.error('[RESEND] Connection error:', error);
    return false;
  }
}

export async function sendQuoteEmail(data: {
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  requirement: string;
}): Promise<boolean> {
  const submissionDate = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f5f5f5; padding: 20px;">
      <div style="background: #0B0B0B; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: #C9A227; margin: 0; font-size: 24px;">SRS ENGINEERS</h1>
        <p style="color: #999; margin: 5px 0 0; font-size: 12px;">Engineering Excellence. Powering Tomorrow.</p>
      </div>
      <div style="background: #fff; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ddd;">
        <h2 style="color: #0B0B0B; margin-top: 0;">New Quote Request</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold; width: 120px;">Name:</td><td style="padding: 8px 0; color: #333;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Company:</td><td style="padding: 8px 0; color: #333;">${data.company || 'N/A'}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Phone:</td><td style="padding: 8px 0; color: #333;">${data.phone}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Email:</td><td style="padding: 8px 0; color: #333;">${data.email}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">City:</td><td style="padding: 8px 0; color: #333;">${data.city}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Requirement:</td><td style="padding: 8px 0; color: #333;">${data.requirement}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Submitted:</td><td style="padding: 8px 0; color: #333;">${submissionDate}</td></tr>
        </table>
      </div>
      <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">This email was sent from the SRS Engineers website contact form.</p>
    </div>
  `;

  // Send to company (replyTo = customer's email)
  const companySent = await sendViaResend(COMPANY_EMAIL, `New Quote Request from ${data.name}`, html, data.email);

  // Send confirmation to user
  const confirmationHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f5f5f5; padding: 20px;">
      <div style="background: #0B0B0B; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: #C9A227; margin: 0; font-size: 24px;">SRS ENGINEERS</h1>
        <p style="color: #999; margin: 5px 0 0; font-size: 12px;">Engineering Excellence. Powering Tomorrow.</p>
      </div>
      <div style="background: #fff; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ddd;">
        <h2 style="color: #0B0B0B;">Dear ${data.name},</h2>
        <p style="color: #333; line-height: 1.6;">Thank you for your interest in SRS Engineers. We have received your quote request and our team will get back to you within 24 hours.</p>
        <p style="color: #333; line-height: 1.6;">Your requirement: ${data.requirement}</p>
        <p style="color: #333; line-height: 1.6;">For urgent queries, please call us at +91 98507 91220 or WhatsApp us.</p>
        <p style="color: #333; line-height: 1.6;">Best regards,<br><strong style="color: #C9A227;">SRS Engineers Team</strong></p>
      </div>
    </div>
  `;

  // If using mock, print details to console for debugging
  if (!RESEND_API_KEY || RESEND_API_KEY.startsWith('re_mock_')) {
    console.log('\n================ MOCK EMAIL SENT (DEVELOPMENT) ================');
    console.log(`[QUOTE] To: ${COMPANY_EMAIL}`);
    console.log(`[QUOTE] Subject: New Quote Request from ${data.name}`);
    console.log(`[QUOTE] Details:`, data);
    console.log('===============================================================\n');
  } else {
    // Attempt confirmation (only works if verified domain or sending to verified email in Resend sandbox)
    await sendViaResend(data.email, 'Thank you for your enquiry - SRS Engineers', confirmationHtml, COMPANY_EMAIL);
  }

  return companySent;
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<boolean> {
  const submissionDate = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f5f5f5; padding: 20px;">
      <div style="background: #0B0B0B; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="color: #C9A227; margin: 0; font-size: 24px;">SRS ENGINEERS</h1>
        <p style="color: #999; margin: 5px 0 0; font-size: 12px;">Engineering Excellence. Powering Tomorrow.</p>
      </div>
      <div style="background: #fff; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ddd;">
        <h2 style="color: #0B0B0B; margin-top: 0;">New Contact Message</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold; width: 120px;">Name:</td><td style="padding: 8px 0; color: #333;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Email:</td><td style="padding: 8px 0; color: #333;">${data.email}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Phone:</td><td style="padding: 8px 0; color: #333;">${data.phone || 'N/A'}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Subject:</td><td style="padding: 8px 0; color: #333;">${data.subject || 'N/A'}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Message:</td><td style="padding: 8px 0; color: #333;">${data.message}</td></tr>
          <tr><td style="padding: 8px 0; color: #666; font-weight: bold;">Submitted:</td><td style="padding: 8px 0; color: #333;">${submissionDate}</td></tr>
        </table>
      </div>
      <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">This email was sent from the SRS Engineers website contact form.</p>
    </div>
  `;

  // Send contact notification to company (replyTo = customer's email)
  const contactSent = await sendViaResend(COMPANY_EMAIL, `New Contact Message from ${data.name}: ${data.subject}`, html, data.email);

  if (!RESEND_API_KEY || RESEND_API_KEY.startsWith('re_mock_')) {
    console.log('\n================ MOCK EMAIL SENT (DEVELOPMENT) ================');
    console.log(`[CONTACT] To: ${COMPANY_EMAIL}`);
    console.log(`[CONTACT] Subject: New Contact Message from ${data.name}`);
    console.log(`[CONTACT] Details:`, data);
    console.log('===============================================================\n');
  }

  return contactSent;
}
