// Server-safe building blocks for redesigned pages. Classes: styles/site.css.
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { Status } from '@/lib/site/status';

export function Section({ id, tone, rule, labelledBy, children, className = '' }: {
  id?: string; tone?: 'subtle' | 'inverse'; rule?: boolean; labelledBy?: string; children: React.ReactNode; className?: string;
}) {
  const cls = ['tn-section', tone === 'subtle' && 'tn-section--subtle', tone === 'inverse' && 'tn-inverse', rule && 'tn-section--rule', className].filter(Boolean).join(' ');
  return <section id={id} className={cls} aria-labelledby={labelledBy}><div className="tn-container">{children}</div></section>;
}

export function SectHead({ id, title, lead, split, as = 'h2' }: { id?: string; title: React.ReactNode; lead?: React.ReactNode; split?: boolean; as?: 'h1' | 'h2' }) {
  const H = as;
  return (
    <div className={`tn-sect-head${split ? ' tn-sect-head--split' : ''}`}>
      <H id={id} className={as === 'h1' ? 'tn-h1' : 'tn-h2'}>{title}</H>
      {lead && <p className="tn-lead">{lead}</p>}
    </div>
  );
}

export function StatusLabel({ status, children }: { status: Status; children: React.ReactNode }) {
  return <span className={`tn-status tn-status--${status}`}>{children}</span>;
}

export function LinkArrow({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="tn-link-arrow">{children}<ArrowRight aria-hidden="true" /></a>;
}

export function Btn({ href, kind = 'primary', children, onClickTrack }: { href: string; kind?: 'primary' | 'secondary'; children: React.ReactNode; onClickTrack?: string }) {
  return <a href={href} className={`tn-btn tn-btn--${kind}`} data-track={onClickTrack}>{children}</a>;
}

/** Browser-framed screenshot. `url` is shown in the bar; omit for a plain frame. */
export function Shot({ src, alt, url, crop, width = 1440, height = 900, caption, eager }: {
  src: string; alt: string; url?: string; crop?: boolean; width?: number; height?: number; caption?: React.ReactNode; eager?: boolean;
}) {
  return (
    <figure style={{ margin: 0 }}>
      <div className={`tn-shot${crop ? ' tn-shot--crop' : ''}`}>
        {url && <div className="tn-shot__bar" aria-hidden="true" data-agent-exclude=""><i /><i /><i /><span>{url}</span></div>}
        <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {caption && <figcaption className="tn-figcap tn-meta">{caption}</figcaption>}
    </figure>
  );
}

export function Faq({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <div className="tn-faq">
      {items.map(([q, a]) => (
        <details key={q}><summary>{q}<ChevronDown aria-hidden="true" /></summary><p>{a}</p></details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: [string, string][]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Ścieżka" className="tn-crumbs">
      <ol>{items.map((c) => <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>)}</ol>
    </nav>
  );
}

export function crumbsJsonLd(items: { href: string; label: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: `https://tovernet.online${c.href}` })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Cta({ title, lead, children }: { title: React.ReactNode; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="tn-cta">
      <div className="tn-stack-3"><h2 className="tn-h2">{title}</h2>{lead && <p className="tn-lead">{lead}</p>}</div>
      <div className="tn-actions">{children}</div>
    </div>
  );
}
