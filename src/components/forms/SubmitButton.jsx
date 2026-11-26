// The accent submit button used by every form (the arrow slides on hover, see buttons.css).
export default function SubmitButton({ children, busy, busyLabel = 'Sending…' }) {
  return (
    <button className="btn btn--accent btn--block" type="submit" disabled={busy}>
      <span>{busy ? busyLabel : children}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
