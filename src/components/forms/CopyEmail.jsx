'use client';

import { useRef, useState } from 'react';

/** The email address with a "Copy" button (styles: sections/contact.css). */
export default function CopyEmail({ email }) {
  const [status, setStatus] = useState('');
  const timer = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Press ⌘/Ctrl + C');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2400);
  };

  return (
    <div className="mail">
      <a href={`mailto:${email}`} className="link mail__addr">
        {email}
      </a>
      <button className="mail__copy mono" type="button" onClick={copy}>
        Copy
      </button>
      <span className="mail__status mono" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
