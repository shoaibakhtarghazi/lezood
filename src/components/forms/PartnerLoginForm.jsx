'use client';

import { useState } from 'react';
import { site } from '@/data/site';
import { useForm } from './useForm';
import Field from './Field';
import SubmitButton from './SubmitButton';

const FIELDS = ['email', 'password'];

/**
 * The partner portal sign-in form.
 * TODO (client): there is no partner portal behind this yet. Once it exists, replace the message
 * below with the real sign-in request (and redirect to the portal on success).
 */
export default function PartnerLoginForm() {
  const { errors, onBlur, onInput, validate } = useForm(FIELDS);
  const [showPassword, setShowPassword] = useState(false);
  const [note, setNote] = useState('');

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate(event.currentTarget)) return;
    setNote(`The partner portal is not open yet. Email ${site.email} and we will set up your access.`);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field
        id="pl-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        inputMode="email"
        error={errors.email}
        onBlur={onBlur}
        onInput={onInput}
      />
      <div className="pt-password">
        <Field
          id="pl-password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          autoComplete="current-password"
          error={errors.password}
          onBlur={onBlur}
          onInput={onInput}
        />
        <button
          type="button"
          className="pt-password__toggle mono"
          aria-pressed={showPassword}
          onClick={() => setShowPassword((value) => !value)}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      <SubmitButton>Sign In</SubmitButton>
      <p className="form__done" role="status" aria-live="polite">
        {note}
      </p>
    </form>
  );
}
