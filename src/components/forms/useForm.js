'use client';

import { useState } from 'react';
import { rules } from '@/lib/forms';

/**
 * Validation for the site's forms, the same behaviour everywhere: check a field when it is left,
 * re-check it while typing once it shows an error, and on submit focus the first bad field.
 * `names` are the fields to validate (keys of `rules` in @/lib/forms).
 */
export function useForm(names) {
  const [errors, setErrors] = useState({});
  const check = (name, value) => (names.includes(name) ? rules[name](value) : '');

  return {
    errors,
    onBlur: (event) => {
      const { name, value } = event.target;
      if (value) setErrors((current) => ({ ...current, [name]: check(name, value) }));
    },
    onInput: (event) => {
      const { name, value } = event.target;
      if (errors[name]) setErrors((current) => ({ ...current, [name]: check(name, value) }));
    },
    /** Validates every field; returns true when all are fine. */
    validate: (form) => {
      const next = {};
      let firstBad = null;
      names.forEach((name) => {
        const element = form.elements[name];
        const message = check(name, element.value);
        next[name] = message;
        if (message && !firstBad) firstBad = element;
      });
      setErrors(next);
      if (firstBad) firstBad.focus();
      return !firstBad;
    },
  };
}
