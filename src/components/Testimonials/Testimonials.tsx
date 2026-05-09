import React, { useState } from 'react';
import styles from './Testimonials.module.css';
import SectionTag from '../UI/SectionTag';
import { useInView } from '../../hooks/useInView';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Mariana Santos',
    role: 'Designer Gráfica, 34 anos',
    text: 'Tinha medo de dentista desde criança. Na Lumina Dental fui atendida com tanta paciência e carinho que hoje vou sem nenhum receio. Meu sorriso mudou completamente com as facetas!',
    stars: 5,
    treatment: 'Facetas de Porcelana',
    initials: 'MS',
  },
  {
    name: 'Carlos Eduardo Lima',
    role: 'Empresário, 48 anos',
    text: 'Perdi dois dentes e achei que nunca mais teria um sorriso bonito. Os implantes ficaram perfeitos — nem parece que são artificiais. Profissionalismo de altíssimo nível.',
    stars: 5,
    treatment: 'Implantes Dentários',
    initials: 'CL',
  },
  {
    name: 'Ana Beatriz Torres',
    role: 'Professora, 29 anos',
    text: 'Fiz o clareamento a laser e o resultado foi incrível — 7 tons mais claro sem sentir absolutamente nada. Equipe extremamente atenciosa do início ao fim.',
    stars: 5,
    treatment: 'Clareamento a Laser',
    initials: 'AT',
  },
  {
    name: 'Roberto Mendes',
    role: 'Advogado, 42 anos',
    text: 'A ortodontia com alinhadores foi a melhor decisão. Discreto, confortável e o resultado foi antes do prazo previsto. A equipe é simplesmente excepcional.',
    stars: 5,
    treatment: 'Orthodontia Invisível',
    initials: 'RM',
  },
  {
    name: 'Fernanda Oliveira',
    role: 'Médica, 36 anos',
    text: 'Como profissional da saúde, sou muito exigente com higiene e protocolos. A Lumina superou todas as minhas expectativas. Indicaria a qualquer pessoa.',
    stars: 5,
    treatment: 'Tratamento Periodontal',
    initials: 'FO',
  },
];

const Testimonials: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);

  const visible = [
    testimonials[(idx) % testimonials.length],
    testimonials[(idx + 1) % testimonials.length],
    testimonials[(idx + 2) % testimonials.length],
  ];

  return (
    <section className={styles.section} ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <SectionTag label="Depoimentos" />
          <h2 className={styles.heading}>
            O que nossos pacientes <em>dizem</em>
          </h2>
        </div>

        <div className={[styles.carousel, inView ? styles.visible : ''].join(' ')}>
          <div className={styles.cards}>
            {visible.map((t, i) => (
              <div
                key={`${idx}-${i}`}
                className={[styles.card, i === 0 ? styles.cardFocused : ''].join(' ')}
              >
                <Quote size={20} className={styles.quoteIcon} />
                <p className={styles.text}>{t.text}</p>
                <div className={styles.stars}>
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} size={14} fill="currentColor" />
                  ))}
                </div>
                <div className={styles.author}>
                  <div className={styles.authorAvatar}>{t.initials}</div>
                  <div>
                    <div className={styles.authorName}>{t.name}</div>
                    <div className={styles.authorRole}>{t.role}</div>
                    <div className={styles.authorTreatment}>{t.treatment}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.controls}>
            <button className={styles.arrowBtn} onClick={prev} aria-label="Anterior">
              <ChevronLeft size={20} />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={[styles.dot, idx === i ? styles.dotActive : ''].join(' ')}
                  onClick={() => setIdx(i)}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.arrowBtn} onClick={next} aria-label="Próximo">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
