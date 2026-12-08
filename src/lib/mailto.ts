export const CONTACT_EMAIL = "design.arsific@gmail.com";
export const INQUIRY_SUBJECT = "Project Inquiry — Arsific Designs";

export function buildMailto(message: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(INQUIRY_SUBJECT)}&body=${encodeURIComponent(message.trim())}`;
}
