import { NextResponse } from 'next/server';
import { rules } from '@/lib/forms';

// Receives the contact and partner forms and forwards them to FORMS_WEBHOOK_URL (any service that
// accepts a JSON POST: Zapier, Make, Slack, Formspree, your own API ...).
// Without FORMS_WEBHOOK_URL it answers 501 and the browser opens a prefilled email instead.
//
// TODO (before launch): add rate limiting (for example with Vercel's firewall or Upstash).

const FORMS = {
  contact: { required: ['name', 'email', 'message'], optional: ['service'] },
  inquiry: { required: ['name', 'email'], optional: ['service'] }, // the short home form
  partner: { required: ['name', 'email', 'phone'], optional: ['city', 'plan'] },
};
const MAX_LENGTH = 4000;

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend it worked.
  if (data.company) return NextResponse.json({ ok: true });

  const form = FORMS[data.type];
  if (!form) return NextResponse.json({ error: 'unknown_form' }, { status: 400 });

  const clean = {};
  for (const key of [...form.required, ...form.optional]) {
    clean[key] = String(data[key] ?? '').trim().slice(0, MAX_LENGTH);
  }
  for (const key of form.required) {
    if (rules[key](clean[key])) return NextResponse.json({ error: 'invalid_field' }, { status: 400 });
  }

  const url = process.env.FORMS_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: 'not_configured' }, { status: 501 });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: data.type,
        to: process.env.CONTACT_TO_EMAIL || null,
        receivedAt: new Date().toISOString(),
        ...clean,
      }),
    });
    if (!response.ok) throw new Error(`webhook answered ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'delivery_failed' }, { status: 502 });
  }
}
