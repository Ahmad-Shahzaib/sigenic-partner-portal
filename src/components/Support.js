'use client';
import { useState } from 'react';
import styles from './Support.module.css';

export default function Support() {
  const [form, setForm]   = useState({ title: '', type: 'Bug / Issue', priority: 'Medium', area: 'Lithography', desc: '' });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  if (submitted) return (
    <div className="page-wrapper">
      <div className={styles.successScreen}>
        <div className={styles.successIcon}>✓</div>
        <h1 style={{ marginBottom: 8 }}>Ticket Submitted</h1>
        <p className={styles.successText}>Your request has been logged in Zendesk. You&apos;ll receive an email confirmation shortly.</p>
        <p className={styles.ticketId}>Ticket ID: TK-1043</p>
        <button className="btn-primary" onClick={() => setSubmitted(false)}>Submit Another</button>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <h1>Submit a Request</h1>
      <p className="subtitle">Powered by Zendesk — all tickets tracked in one place.</p>

      <div className={styles.formCard}>
        <div className={styles.field}>
          <label className="field-label">Request Title</label>
          <input
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Briefly describe the issue"
          />
        </div>

        <div className="three-col">
          <div>
            <label className="field-label">Type</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}>
              {['Bug / Issue','General Support','Feature Request','Demo Request'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label">Priority</label>
            <select value={form.priority} onChange={e => set('priority', e.target.value)}>
              {['Low','Medium','High','Critical'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label">Product Area</label>
            <select value={form.area} onChange={e => set('area', e.target.value)}>
              {['Lithography','Etch','CMP','Diffusion','Metrology'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        <div className={styles.field} style={{ marginTop: '1rem' }}>
          <label className="field-label">Description</label>
          <textarea
            value={form.desc}
            onChange={e => set('desc', e.target.value)}
            placeholder="Provide additional context, steps to reproduce, or relevant data..."
            rows={4}
          />
        </div>

        <button
          className="btn-primary"
          onClick={() => form.title.trim() && setSubmitted(true)}
          style={{ opacity: form.title.trim() ? 1 : 0.5 }}
        >
          Submit to Zendesk →
        </button>
      </div>
    </div>
  );
}
