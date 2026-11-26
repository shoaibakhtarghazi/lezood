// A surface with the pointer-following spotlight border. The effect itself is handled by
// <PointerEffects /> through the data-spot attribute, so this stays a simple server component.
export default function SpotlightCard({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={className} data-spot="" {...rest}>
      {children}
    </Tag>
  );
}