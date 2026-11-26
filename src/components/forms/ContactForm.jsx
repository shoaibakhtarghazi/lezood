'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { submitForm, mailtoLink } from '@/lib/forms';
import { useForm } from './useForm';
import Field from './Field';
import SubmitButton from './SubmitButton';

const FIELDS = ['name', 'email', 'message'];

/** The project inquiry form on /contact. `defaultService` comes from the ?service= link. */
export default function ContactForm({ services, defaultService }) {
  const { errors, onBlur, onInput, validate } = useForm(FIELDS);
  const [state, setState] = useState({ status: 'idle', note: '' });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validate(form)) return;

    const data = Object.fromEntries(new FormData(form));
    setState({ status: 'sending', note: '' });
    const { status } = await submitForm('contact', data);

    if (status === 'sent') {
      form.reset();
      setState({
        status: 'done',
        note: 'Thanks — we have your message. A senior engineer replies within 24 hours.',
      });
    } else if (status === 'fallback') {
      window.location.href = mailtoLink(site.email, `Project inquiry — ${data.service}`, [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Need: ${data.service}`,
        '',
        data.message,
      ]);
      setState({
        status: 'done',
        note: 'Thanks — your email app has the message ready to send. We reply within 24 hours.',
      });
    } else {
      setState({
        status: 'error',
        note: `Something went wrong. Please email ${site.email} or message us on WhatsApp.`,
      });
    }
  };

  const busy = state.status === 'sending';

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field--hp sr" aria-hidden="true">
        <label htmlFor="ct-company">Company (leave empty)</label>
        <input id="ct-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field
        id="ct-name"
        name="name"
        label="Full Name"
        required
        autoComplete="name"
        error={errors.name}
        onBlur={onBlur}
        onInput={onInput}
      />
      <Field
        id="ct-email"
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
      <fieldset className="field">
        <legend>What do you need?</legend>
        <div className="pick">
          {services.map((service) => (
            <label key={service}>
              <input
                type="radio"
                name="service"
                value={service}
                defaultChecked={service === defaultService}
              />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field
        id="ct-message"
        name="message"
        label="Technical Requirements & Scope"
        required
        textarea
        rows={5}
        error={errors.message}
        onBlur={onBlur}
        onInput={onInput}
      />
      <SubmitButton busy={busy}>Send Message &amp; Book Call</SubmitButton>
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
