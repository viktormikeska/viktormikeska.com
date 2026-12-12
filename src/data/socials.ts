export interface SocialLink {
  id: string;
  label: string;
  href: string;
  /** Base64 of the real href. Decoded in the browser so it never sits in the HTML as plain text. */
  encoded?: string;
}

export const socials: SocialLink[] = [
  { id: 'email', label: 'Email', href: '#', encoded: 'bWFpbHRvOnZpay5taWtlc2thQGdtYWlsLmNvbQ==' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/viktormikeska' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/viktormikeska' },
  { id: 'x', label: 'X (Twitter)', href: 'https://x.com/viktormikeska' },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/viktormikeska' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@viktormikeska' },
];
