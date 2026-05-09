import React, { useEffect, useRef } from 'react';
import styles from './Hero.module.css';
import Button from '../UI/Button';
import { ArrowDown, Star, ShieldCheck, Clock } from 'lucide-react';

const stats = [
  { icon: <Star size={16} />, value: '4.9', label: 'Avaliação média' },
  { icon: <ShieldCheck size={16} />, value: '12+', label: 'Anos de experiência' },
  { icon: <Clock size={16} />, value: '8.000+', label: 'Pacientes atendidos' },
];

const Hero: React.FC = () => {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      const w = window.innerWidth, h = window.innerHeight;
      const dx = (x / w - 0.5) * 40, dy = (y / h - 0.5) * 40;
      if (orb1.current) orb1.current.style.transform = `translate(${dx * 0.6}px, ${dy * 0.6}px)`;
      if (orb2.current) orb2.current.style.transform = `translate(${-dx * 0.4}px, ${-dy * 0.4}px)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const scrollDown = () => {
    document.querySelector('#sobre')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero} id="hero">
      {/* Background orbs */}
      <div className={styles.bg}>
        <div className={styles.orb1} ref={orb1} />
        <div className={styles.orb2} ref={orb2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.content}>
        {/* Badge */}
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Clínica referência em Recife · PE
        </div>

        {/* Heading */}
        <h1 className={styles.heading}>
          <span className={styles.headingLine1}>Seu Sorriso,</span>
          <span className={styles.headingLine2}>Nossa Arte.</span>
        </h1>

        <p className={styles.sub}>
          Cuidado odontológico de excelência com tecnologia de ponta e uma equipe
          apaixonada por transformar vidas através de sorrisos saudáveis e confiantes.
        </p>

        <div className={styles.actions}>
          <Button size="lg">Agendar Minha Consulta</Button>
          <Button size="lg" variant="ghost">Ver Tratamentos</Button>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statIcon}>{s.icon}</span>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Visual card */}
      <div className={styles.visual}>
        <div className={styles.visualCard}>
          <div className={styles.visualInner}>
            <div className={styles.tooth}>
              <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M60 8C42 8 22 20 22 44c0 12 4 22 8 32 4 12 6 30 8 40 2 10 6 14 10 14s8-8 12-24c2-6 4-8 8-8s6 2 8 8c4 16 8 24 12 24s8-4 10-14c2-10 4-28 8-40 4-10 8-20 8-32 0-24-20-36-38-36z"
                  fill="url(#toothGrad)" />
                <defs>
                  <linearGradient id="toothGrad" x1="22" y1="8" x2="98" y2="140" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#e8f4f8"/>
                    <stop offset="1" stopColor="#c8e6f0"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className={styles.pulseRing} />
          </div>

          {/* Floating chips */}
          <div className={styles.chip1}>
            <ShieldCheck size={14} />
            <span>Tecnologia Digital</span>
          </div>
          <div className={styles.chip2}>
            <Star size={14} />
            <span>Atendimento 5★</span>
          </div>
        </div>
      </div>

      {/* Scroll arrow */}
      <button className={styles.scrollBtn} onClick={scrollDown} aria-label="Rolar para baixo">
        <ArrowDown size={20} />
      </button>
    </section>
  );
};

export default Hero;
