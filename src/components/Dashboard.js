'use client';
import styles from './Dashboard.module.css';

const tickets = [
  { id: 'TK-1042', title: 'Yield drop on ASML NXE lithography cell', status: 'In Progress', age: '2d' },
  { id: 'TK-1039', title: 'CMP process parameter drift — fab C',      status: 'Open',        age: '4d' },
  { id: 'TK-1031', title: 'Request: Quarterly review session',         status: 'Resolved',    age: '8d' },
];

const stats = [
  { label: 'Open Tickets',      value: '3',    delta: '−2 this week' },
  { label: 'Avg. Resolution',   value: '18h',  delta: '↓ 6h improved' },
  { label: 'Knowledge Articles',value: '47',   delta: '+4 new' },
  { label: 'Est. Annual Savings',value: '$1.2M',delta: 'via ROI tool' },
];

const badgeClass = { Resolved: 'badge-green', 'In Progress': 'badge-amber', Open: 'badge-red' };

export default function Dashboard({ setPage }) {
  return (
    <div className="page-wrapper">
      <p className={styles.greeting}>Good morning</p>
      <h1>Partner Dashboard</h1>
      <p className="subtitle">Welcome back, Partner Team</p>

      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className={styles.statCard}>
            <p className={styles.statLabel}>{s.label}</p>
            <p className={styles.statValue}>{s.value}</p>
            <p className={styles.statDelta}>{s.delta}</p>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-head">
            Recent Tickets
            <button className={styles.viewAll} onClick={() => setPage('support')}>View all →</button>
          </div>
          {tickets.map((tk, i) => (
            <div key={tk.id} className={`${styles.ticketRow} ${i < tickets.length - 1 ? styles.ticketBorder : ''}`}>
              <span className={styles.ticketId}>{tk.id}</span>
              <span className={styles.ticketTitle}>{tk.title}</span>
              <span className={`badge ${badgeClass[tk.status]}`}>{tk.status}</span>
              <span className={styles.ticketAge}>{tk.age}</span>
            </div>
          ))}
        </div>

        <div className={styles.sideStack}>
          <div className={styles.ctaCard}>
            <p className={styles.ctaLabel}>Quick Action</p>
            <p className={styles.ctaTitle}>Estimate your cost savings</p>
            <button className="btn-primary" style={{ width: '100%' }} onClick={() => setPage('calculator')}>
              Open ROI Calculator →
            </button>
          </div>
          <div className={styles.kbMini}>
            <p className={styles.kbMiniLabel}>Recent Knowledge</p>
            {['Yield optimization best practices', 'CMP endpoint detection guide', 'Excursion response playbook'].map(a => (
              <button key={a} className={styles.kbLink} onClick={() => setPage('knowledge')}>{a}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
