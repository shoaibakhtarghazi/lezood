import Image from 'next/image';
import '@/styles/components/logo-img.css';
import { logo } from '@/data/brand';
import LogoMark from './LogoMark';

// The logo shown inside the header and footer links: your own file when one is set in
// src/data/brand.js, otherwise the built-in mark with the word "lezood".
// (The link around it carries the accessible name, so the image itself has an empty alt.)
export default function Logo() {
  if (!logo.src) {
    return (
      <>
        <LogoMark />
        lezood
      </>
    );
  }
  return (
    <Image
      className="logo__img"
      src={logo.src}
      alt=""
      width={logo.width}
      height={logo.height}
      style={{ '--logo-h': `${logo.displayHeight}px` }}
      unoptimized={logo.src.endsWith('.svg')}
      priority
    />
  );
}
