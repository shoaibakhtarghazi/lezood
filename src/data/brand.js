// The site logo (header and footer).
//
// Leave `src` empty to use the built-in logo: the three-layer mark with the word "lezood".
// To use your own logo file:
//   1. put it in public/images/ (SVG is best; PNG or WebP work too), for example public/images/logo.svg
//   2. set `src` to its path below, and `width` / `height` to its real size in pixels
//      (only the proportion matters, the site scales it to `displayHeight`)
// The file should be the complete logo (mark + name) and look good on a dark background.

export const logo = {
  src: '', // for example '/images/logo.svg'
  width: 140,
  height: 36,
  displayHeight:70, // height in the header and footer, in CSS pixels
};
