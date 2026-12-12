export const CONTACT_EMAIL = "design.arsific@gmail.com";
export const INQUIRY_SUBJECT = "Project Inquiry — Arsific Designs";

export function buildMailto(message: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(message.trim())}`;
}

export function buildGmailCompose(message: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: INQUIRY_SUBJECT,
    body: message.trim(),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
