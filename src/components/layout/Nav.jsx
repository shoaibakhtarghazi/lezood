'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/env';
import { mainNav } from '@/data/navigation';
import Logo from '@/components/ui/Logo';
import ButtonLabel from '@/components/ui/ButtonLabel';
import '@/styles/components/nav-earn.css';

const isActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

const linkClass = (active, highlight) =>
  [active && 'is-active', highlight && 'nav__earn'].filter(Boolean).join(' ') || undefined;

// The small "$" badge in front of the highlighted link ("Earn with us").
const Coin = () => (
  <span className="nav__coin" aria-hidden="true">
    $
  </span>
);

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  // Mobile menu: Escape and a click outside close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current.focus();
      }
    };
    const onClick = (event) => {
      if (!navRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  // Menu links rise in when it opens.
  useEffect(() => {
    if (!open || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      menuRef.current.querySelectorAll('a'),
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: 'expo.out' }
    );
    return () => tween.kill();
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="nav" id="nav" ref={navRef}>
      <div className="nav__pill">
        <Link href="/" className="logo" aria-label="Lezood home">
          <Logo />
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {mainNav.map(({ href, label, highlight }) => (
            <Link
              key={href}
              href={href}
              className={linkClass(isActive(pathname, href), highlight)}
              aria-current={isActive(pathname, href) ? 'page' : undefined}
            >
              {highlight && <Coin />}
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn--accent btn--sm nav__cta">
          <ButtonLabel>Book a call</ButtonLabel>
        </Link>
        <button
          ref={buttonRef}
          className="nav__menu"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav__burger" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div className="menu" id="menu" hidden={!open} ref={menuRef}>
        <nav aria-label="Mobile">
          {mainNav.map(({ href, label, highlight }) => (
            <Link key={href} href={href} className={linkClass(false, highlight)} onClick={close}>
              {highlight && <Coin />}
              {label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn--accent btn--block" onClick={close}>
            <ButtonLabel>Book a discovery call</ButtonLabel>
          </Link>
        </nav>
      </div>
    </header>
  );
}
