'use client';

import Link from 'next/link';
import { T } from '../../../components/Localized';

export default function BackButton() {
  return (
    <Link
      href="/blog"
      style={{
        color: 'var(--text-muted)',
        textDecoration: 'none',
        fontSize: '0.95rem',
        display: 'inline-block',
        marginBottom: '2rem',
        transition: 'color 0.2s'
      }}
      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'}
      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}
    >
      <T en="← Back to blog" pt="← Voltar para o blog" />
    </Link>
  );
}
