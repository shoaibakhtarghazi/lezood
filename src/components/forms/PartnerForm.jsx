'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { submitForm, mailtoLink } from '@/lib/forms';
import { useForm } from './useForm';
import Field from './Field';
import SubmitButton from './SubmitButton';

const FIELDS = ['name', 'email', 'phone'];

/** The partner application form on /partners/apply. */
export default function PartnerForm() {
  const { errors, onBlur, onInput, validate } = useForm(FIELDS);
  const [state, setState] = useState({ status: 'idle', note: '' });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;

    const data = Object.fromEntries(new FormData(form));
    setState({ status: 'sending', note: '' });
    const { status } = await submitForm('partner', data);

    if (status === 'sent') {
      form.reset();
      setState({
        status: 'done',
        note: 'Thank you. We review every application personally and reply within 24–48 hours.',
      });
    } else if (status === 'fallback') {
      window.location.href = mailtoLink(site.email, 'Partner application', [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `City: ${data.city}`,
        '',
        `How I plan to bring clients: ${data.plan}`,
      ]);
      setState({
        status: 'done',
        note: 'Thanks — your email app has the application ready to send. We reply within 24–48 hours.',
      });
    } else {
      setState({
        status: 'error',
        note: `Something went wrong. Please email ${site.email} and we will take it from there.`,
      });
    }
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field--hp sr" aria-hidden="true">
        <label htmlFor="pt-company">Company (leave empty)</label>
        <input id="pt-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field
        id="pt-name"
        name="name"
        label="Full Name"
        required
        autoComplete="name"
        error={errors.name}
        onBlur={onBlur}
        onInput={onInput}
      />
      <Field
        id="pt-email"
        name="email"
        type="email"
        label="Email"
        required
        autoComplete="email"
        inputMode="email"
        error={errors.email}
        onBlur={onBlur}
        onInput={onInput}
      />
      <Field
        id="pt-phone"
        name="phone"
        type="tel"
        label="Phone"
        required
        autoComplete="tel"
        inputMode="tel"
        error={errors.phone}
        onBlur={onBlur}
        onInput={onInput}
      />
      <Field id="pt-city" name="city" label="City" autoComplete="address-level2" />
      <Field
        id="pt-plan"
        name="plan"
        label="How do you plan to bring clients to Lezood?"
        textarea
        rows={4}
      />
      <SubmitButton busy={state.status === 'sending'}>Submit Application</SubmitButton>
      <p
        className={state.status === 'error' ? 'form__error' : 'form__done'}
        role={state.status === 'error' ? 'alert' : 'status'}
        aria-live="polite"
      >
        {state.note}
      </p>
    </form>
  );
}
