// Form helpers shared by the browser forms and the /api/forms route (no browser-only code here).

// Each rule returns an error message, or '' when the value is fine.
export const rules = {
  name: (v) => (v.trim().length > 1 ? '' : 'Please enter your name.'),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email like name@company.com.',
  phone: (v) =>
    v.replace(/\D/g, '').length >= 7 ? '' : 'Enter a phone number we can reach you on.',
  message: (v) =>
    v.trim().length >= 10 ? '' : 'Tell us a little about what you want to build.',
  password: (v) => (v ? '' : 'Enter your password.'),
};

/**
 * Sends a form to /api/forms. Resolves to { status } where status is:
 *   'sent'     delivered
 *   'fallback' the site has no delivery set up (or the network failed): the caller opens a
 *              prefilled email instead, so the message is never lost silently
 *   'error'    the server refused it
 */
export async function submitForm(type, fields) {
  try {
    const response = await fetch('/api/forms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, ...fields }),
    });
    if (response.ok) return { status: 'sent' };
    if (response.status === 501) return { status: 'fallback' };
    return { status: 'error' };
  } catch {
    return { status: 'fallback' };
  }
}

/** A mailto: link with the form's content, used when the site cannot deliver it itself. */
export function mailtoLink(to, subject, lines) {
  const body = lines.filter(Boolean).join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
