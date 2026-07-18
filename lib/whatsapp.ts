export function generateWhatsAppLink(phone: string, message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function buildQuoteWhatsAppMessage(data: {
  name: string;
  company?: string;
  phone: string;
  email: string;
  city: string;
  requirement: string;
}): string {
  return `*New Quote Request - SRS Engineers Website*

*Name:* ${data.name}
*Company:* ${data.company || 'N/A'}
*Phone:* ${data.phone}
*Email:* ${data.email}
*City:* ${data.city}
*Requirement:* ${data.requirement}`;
}

export function buildContactWhatsAppMessage(data: {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
}): string {
  return `*New Contact Message - SRS Engineers Website*

*Name:* ${data.name}
*Email:* ${data.email}
*Phone:* ${data.phone || 'N/A'}
*Subject:* ${data.subject || 'N/A'}
*Message:* ${data.message}`;
}
