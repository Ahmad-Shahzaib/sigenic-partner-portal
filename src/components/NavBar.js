'use client';
import styles from './NavBar.module.css';

export default function NavBar({ dark, setDark, page, setPage, user, onLogout }) {
  const pages = [
    { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
    { id: 'support',   label: 'Support',   icon: '◎' },
    { id: 'calculator',label: 'ROI Calculator', icon: '◈' },
    { id: 'knowledge', label: 'Knowledge', icon: '☰' },
  ];

  return (
    <>
      {/* Top Nav */}
      <nav className={styles.nav}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path d="M3 13L8 3L13 13M5.5 9.5H10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className={styles.logoName}>Sigenic</span>
            <span className={styles.logoTag}>partner portal</span>
          </div>
          <div className={styles.desktopLinks}>
            {pages.map(p => (
              <button
                key={p.id}
                className={`${styles.navBtn} ${page === p.id ? styles.navBtnActive : ''}`}
                onClick={() => setPage(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.right}>
          <button className={styles.darkBtn} onClick={() => setDark(!dark)}>
            {dark ? '☀ Light' : '◑ Dark'}
          </button>
          <button className={styles.logoutBtn} onClick={onLogout} title="Sign out">
            ↩
          </button>
          <div className={styles.avatar} title={user}>
            {user ? user.substring(0, 2).toUpperCase() : 'PT'}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Nav */}
      <div className={styles.tabNav}>
        {pages.map(p => (
          <button
            key={p.id}
            className={`${styles.tabBtn} ${page === p.id ? styles.tabBtnActive : ''}`}
            onClick={() => setPage(p.id)}
          >
            <span className={styles.tabIcon}>{p.icon}</span>
            <span>{p.id === 'calculator' ? 'ROI' : p.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
