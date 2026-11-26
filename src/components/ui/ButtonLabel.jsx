// Button text that "rolls" on hover. The CSS shows a duplicate of the text through data-t.
export default function ButtonLabel({ children }) {
  return (
    <span className="lbl">
      <i data-t={children}>{children}</i>
    </span>
  );
}
