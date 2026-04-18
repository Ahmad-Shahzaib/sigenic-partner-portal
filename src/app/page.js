'use client';
import { useState, useEffect } from 'react';
import Login      from '@/components/Login';
import NavBar     from '@/components/NavBar';
import Dashboard  from '@/components/Dashboard';
import Support    from '@/components/Support';
import Calculator from '@/components/Calculator';
import Knowledge  from '@/components/Knowledge';

export default function Home() {
  const [dark, setDark]         = useState(false);
  const [page, setPage]         = useState('dashboard');
  const [user, setUser]         = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  if (!user) {
    return <Login onLogin={(email) => setUser(email)} />;
  }

  return (
    <>
      <NavBar dark={dark} setDark={setDark} page={page} setPage={setPage} user={user} onLogout={() => { setUser(null); setPage('dashboard'); }} />
      {page === 'dashboard'  && <Dashboard  setPage={setPage} />}
      {page === 'support'    && <Support />}
      {page === 'calculator' && <Calculator />}
      {page === 'knowledge'  && <Knowledge />}
    </>
  );
}
