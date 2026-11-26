'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { homeContact } from '@/data/contact';
import { submitForm, mailtoLink } from '@/lib/forms';
import { useForm } from './useForm';
import Field from './Field';
import SubmitButton from './SubmitButton';

const FIELDS = ['name', 'email'];

/** The short "submit brief" form at the bottom of the home page. */
export default function HomeInquiryForm() {
  const { errors, onBlur, onInput, validate } = useForm(FIELDS);
  const [state, setState] = useState({ status: 'idle', note: '' });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;

    const data = Object.fromEntries(new FormData(form));
    setState({ status: 'sending', note: '' });
    const { status } = await submitForm('inquiry', data);

    if (status === 'sent') {
      form.reset();
      setState({
        status: 'done',
        note: 'Thanks — we have your inquiry. A senior engineer replies within 24 hours.',
      });
    } else if (status === 'fallback') {
      window.location.href = mailtoLink(site.email, 'Project inquiry', [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Scope: ${data.service || 'not selected'}`,
      ]);
      setState({
        status: 'done',
        note: 'Thanks — your email app has the inquiry ready to send. We reply within 24 hours.',
      });
    } else {
      setState({
        status: 'error',
        note: `Something went wrong. Please email ${site.email} or message us on WhatsApp.`,
      });
    }
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p className="hc-formlabel mono">{homeContact.formLabel}</p>
      <div className="field--hp sr" aria-hidden="true">
        <label htmlFor="hc-company">Company (leave empty)</label>
        <input id="hc-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field
        id="hc-name"
        name="name"
        label="Your Name"
        required
        autoComplete="name"
        error={errors.name}
        onBlur={onBlur}
        onInput={onInput}
      />
      <Field
        id="hc-email"
        name="email"
        type="email"
        label="Work Email"
        required
        autoComplete="email"
        inputMode="email"
        error={errors.email}
        onBlur={onBlur}
        onInput={onInput}
      />
      <div className="field">
        <label htmlFor="hc-service">{homeContact.scopeLabel}</label>
        <select id="hc-service" name="service" defaultValue="">
          <option value="">{homeContact.scopePlaceholder}</option>
          {homeContact.scopes.map((scope) => (
            <option key={scope} value={scope}>
              {scope}
            </option>
          ))}
        </select>
      </div>
      <SubmitButton busy={state.status === 'sending'}>{homeContact.submit}</SubmitButton>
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
