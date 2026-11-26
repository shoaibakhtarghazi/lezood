import Link from 'next/link';
import { cn } from '@/lib/cn';
import ButtonLabel from './ButtonLabel';
import Icon from './Icons';

/**
 * One button for everything.
 *  - href="/page"            -> Next.js <Link>
 *  - href="#id" / mailto: .. -> plain <a>
 *  - href="https://..."      -> plain <a>, opens in a new tab
 *  - no href                 -> <button> (use type="submit" in forms)
 *
 * variant: 'accent' | 'ghost'   size: 'sm'   block: full width   arrow: show the arrow icon
 * magnetic: the button leans toward the pointer (handled by <PointerEffects />)
 */
export default function Button({
  href,
  variant = 'accent',
  size,
  block = false,
  arrow = false,
  magnetic = false,
  className,
  children,
  ...rest
}) {
  const classes = cn(
    'btn',
    `btn--${variant}`,
    size && `btn--${size}`,
    block && 'btn--block',
    className
  );
  const extra = magnetic ? { 'data-magnetic': '' } : {};

  // Plain text gets the rolling hover label. Submit buttons (text changes while sending) stay simple.
  const rolling = typeof children === 'string' && rest.type !== 'submit';
  const content = (
    <>
      {rolling ? <ButtonLabel>{children}</ButtonLabel> : <span>{children}</span>}
      {arrow && <Icon name="arrow" />}
    </>
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...extra} {...rest}>
        {content}
      </button>
    );
  }

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={classes} {...extra} {...rest}>
        {content}
      </Link>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...extra}
      {...rest}
    >
      {content}
    </a>
  );
}