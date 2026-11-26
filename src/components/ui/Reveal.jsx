// Marks an element to fade and rise when it scrolls into view. Any element can do the same
// with the data-reveal attribute; <RevealOnScroll /> (in the layout) does the animating.
export default function Reveal({ as: Tag = 'div', children, ...rest }) {
  return (
    <Tag data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}