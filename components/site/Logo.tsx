/** Flat Tovernet mark (public/brand/tovernet-mark-flat.svg) + wordmark in Inter. */
export default function Logo({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="tn-site-logo" aria-label={label}>
      <img src="/brand/tovernet-mark-flat.svg" alt="" width={26} height={26} />
      <span>Tovernet</span>
    </a>
  );
}
