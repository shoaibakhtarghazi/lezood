// One labelled form field (input or textarea) with its error message. Styles: sections/contact.css
export default function Field({
  id,
  name,
  label,
  error,
  optional,
  required,
  textarea,
  rows = 4,
  type = 'text',
  ...rest
}) {
  const Control = textarea ? 'textarea' : 'input';
  const errorId = `${id}-err`;

  return (
    <div className={`field${error ? ' has-err' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="req" aria-hidden="true">
            {' '}
            *
          </span>
        )}
        {optional && <span className="opt"> (optional)</span>}
      </label>
      <Control
        id={id}
        name={name}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        {...(textarea ? { rows } : { type })}
        {...rest}
      />
      <p className="field__err" id={errorId}>
        {error}
      </p>
    </div>
  );
}
