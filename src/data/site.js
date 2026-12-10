// Site-wide settings shared by pages and scripts.
// The contact address is shown on Privacy, Terms and Contact, and used as the fallback when the
// contact form can't send. Set PUBLIC_CONTACT_EMAIL in Cloudflare only if it ever needs to change.
export const CONTACT_EMAIL = import.meta.env.PUBLIC_CONTACT_EMAIL || 'theoretik9@gmail.com';
