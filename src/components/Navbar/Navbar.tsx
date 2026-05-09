import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import Button from '../UI/Button';
import { Menu, X, Sparkles } from 'lucide-react';

const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Para Quem', href: '#para-quem' },
  { label: 'Equipe', href: '#equipe' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={[styles.header, scrolled ? styles.scrolled : ''].join(' ')}>
      <nav className={styles.nav}>
        {/* Logo */}
        <a href="#hero" className={styles.logo} onClick={() => handleNav('#hero')}>
          <span className={styles.logoIcon}><Sparkles size={18} /></span>
          <span className={styles.logoText}>
            <span className={styles.logoMain}>Lumina</span>
            <span className={styles.logoSub}>Dental</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <button className={styles.link} onClick={() => handleNav(l.href)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className={styles.cta}>
          <Button size="sm">Agendar Consulta</Button>
        </div>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div className={[styles.drawer, open ? styles.drawerOpen : ''].join(' ')}>
        <ul className={styles.drawerLinks}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <button className={styles.drawerLink} onClick={() => handleNav(l.href)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.drawerCta}>
          <Button size="md" onClick={() => setOpen(false)}>Agendar Consulta</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
