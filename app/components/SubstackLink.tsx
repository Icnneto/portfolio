import { T } from './Localized'

// The Substack mark from Simple Icons (CC0).
const SUBSTACK_MARK =
  'M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z'

function SubstackAnchor({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="substack-link">
      <svg className="substack-mark" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={SUBSTACK_MARK} />
      </svg>
      <span>{label}</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </a>
  )
}

/**
 * The same post on Substack, for readers who would rather read it there. `ptInEnglish` marks a Portuguese reader being
 * sent to the English copy, so the label says so before the click.
 */
export default function SubstackLink({ en, pt, ptInEnglish }: { en: string; pt: string; ptInEnglish: boolean }) {
  return (
    <T
      en={<SubstackAnchor href={en} label="Read on Substack" />}
      pt={<SubstackAnchor href={pt} label={ptInEnglish ? 'Ler no Substack (em inglês)' : 'Ler no Substack'} />}
    />
  )
}
