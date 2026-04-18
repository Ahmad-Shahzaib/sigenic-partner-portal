'use client';
import { useState } from 'react';
import styles from './Knowledge.module.css';

const ARTICLES = [
  { cat: 'Troubleshooting', title: 'Yield drop diagnosis — lithography cell',           views: 142, updated: '2d ago',  color: 'var(--danger)' },
  { cat: 'Best Practice',   title: 'CMP endpoint detection optimization guide',          views: 89,  updated: '5d ago',  color: 'var(--accent-text)' },
  { cat: 'SOP',             title: 'Excursion response and containment playbook',        views: 203, updated: '1w ago',  color: 'var(--amber)' },
  { cat: 'FAQ',             title: 'How to interpret Sigenic risk score output',         views: 67,  updated: '2w ago',  color: 'var(--text-muted)' },
  { cat: 'Known Issue',     title: 'Throughput variance on high-NA tools',              views: 55,  updated: '3w ago',  color: 'var(--danger)' },
  { cat: 'Best Practice',   title: 'Defect classification with ML-assisted review',     views: 38,  updated: '1mo ago', color: 'var(--accent-text)' },
];

export default function Knowledge() {
  const [query, setQuery] = useState('');
  const filtered = ARTICLES.filter(a =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.cat.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <h1>Knowledge Base</h1>
      <p className="subtitle">Search guides, SOPs, and best practices.</p>
      <input
        className={styles.searchInput}
        placeholder="Search articles..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div>
        {filtered.map(a => (
          <div key={a.title} className={styles.articleRow}>
            <span className={styles.artCat} style={{ color: a.color }}>{a.cat}</span>
            <span className={styles.artTitle}>{a.title}</span>
            <span className={styles.artMeta}>{a.views} views · {a.updated}</span>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: 'var(--text-faint)', fontSize: 13, textAlign: 'center', padding: '2rem' }}>No articles found.</p>
        )}
      </div>
    </div>
  );
}
