/**
 * How an enquiry leaves the website. This is the only file to change when a form
 * service is added.
 *
 * Current method: open the visitor's email app with the enquiry filled in (mailto).
 * Nothing is stored or sent by the site itself, so the result is "handed-off", never "sent".
 *
 * To use Formspree instead, replace the body of `submitEnquiry` with:
 *
 *   const response = await fetch('https://formspree.io/f/<form-id>', {
 *     method: 'POST',
 *     headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
 *     body: JSON.stringify(enquiry),
 *   });
 *   if (!response.ok) throw new Error('Enquiry could not be sent');
 *   return { status: 'sent' };
 *
 * contact-form.ts already handles the "sent" result and errors. Also update the submit
 * button label and the introduction in EnquiryForm.astro, which describe the email method.
 */
export interface Enquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  product: string;
  message: string;
}

export type EnquiryResult = { status: 'sent' } | { status: 'handed-off' };

export function formatEnquiry(enquiry: Enquiry): { subject: string; body: string } {
  const topic = enquiry.product || enquiry.category;
  const rows: [string, string][] = [
    ['Name', enquiry.name],
    ['Company', enquiry.company],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Product category', enquiry.category],
    ['Product', enquiry.product],
  ];
  const details = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
  return {
    subject: topic ? `Product enquiry: ${topic}` : 'Product enquiry',
    body: [...details, '', enquiry.message].join('\n'),
  };
}

export async function submitEnquiry(enquiry: Enquiry, recipient: string): Promise<EnquiryResult> {
  const { subject, body } = formatEnquiry(enquiry);
  const encodedBody = encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;
  return { status: 'handed-off' };
}
