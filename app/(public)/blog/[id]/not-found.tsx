'use client';

import Link from 'next/link';
import { T } from '../../../components/Localized';

export default function NotFound() {
  return (
    <div className="section">
      <h2 className="section-heading">
        <T en="Blog Post Not Found" pt="Post não encontrado" />
      </h2>
      <p className="body-text" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        <T
          en="The blog post you're looking for doesn't exist or has been removed."
          pt="O post que você procura não existe ou foi removido."
        />
      </p>
      <Link
        href="/blog"
        style={{
          color: 'var(--text-secondary)',
          textDecoration: 'none',
          borderBottom: '1px solid var(--text-secondary)',
          paddingBottom: '2px',
          transition: 'border-color 0.2s'
        }}
        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'var(--text-primary)'}
        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.borderColor = 'var(--text-secondary)'}
      >
        <T en="← Back to blog" pt="← Voltar para o blog" />
      </Link>
    </div>
  );
}
