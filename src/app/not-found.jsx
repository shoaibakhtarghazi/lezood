import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingBlock: '140px 80px' }}>
      <p className="eyebrow mono">404</p>
      <h1 className="h1">
        This page <em>doesn&apos;t exist</em>.
      </h1>
      <p className="lede">The link may be old, or the address was typed wrong.</p>
      <div className="actions">
        <Link href="/" className="btn btn--accent">
          <span>Back to home</span>
        </Link>
      </div>
    </section>
  );
}
