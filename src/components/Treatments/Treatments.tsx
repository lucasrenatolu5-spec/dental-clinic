import React, { useState } from 'react';
import styles from './Treatments.module.css';
import SectionTag from '../UI/SectionTag';
import Button from '../UI/Button';
import { useInView } from '../../hooks/useInView';
import {
  Sparkles, Smile, RefreshCw, Shield, Zap, Activity,
  ChevronRight
} from 'lucide-react';

const treatments = [
  {
    icon: <Sparkles size={24} />,
    category: 'Estética',
    title: 'Clareamento Dental',
    desc: 'Clareamento a laser ou com moldeiras personalizadas para um sorriso vários tons mais branco em poucos dias.',
    highlights: ['Até 8 tons mais claro', 'Sem sensibilidade', 'Resultado imediato'],
    color: '#2a8caa',
  },
  {
    icon: <Smile size={24} />,
    category: 'Estética',
    title: 'Facetas e Lentes de Contato',
    desc: 'Facetas de porcelana ultrafinas que transformam o formato, cor e alinhamento dos dentes com mínimo desgaste.',
    highlights: ['Porcelana premium', 'Durabilidade 15+ anos', 'Naturalidade total'],
    color: '#c8a96e',
  },
  {
    icon: <RefreshCw size={24} />,
    category: 'Reabilitação',
    title: 'Implantes Dentários',
    desc: 'Implantes de titânio com carga imediata, tecnologia 3D e próteses sobre implante de altíssima qualidade.',
    highlights: ['Carga imediata', 'Planejamento digital', 'Garantia de 5 anos'],
    color: '#3fb3d8',
  },
  {
    icon: <Shield size={24} />,
    category: 'Prevenção',
    title: 'Ortodontia Invisível',
    desc: 'Alinhadores transparentes (Invisalign e similares) para correção do alinhamento sem brackets metálicos.',
    highlights: ['100% transparente', 'Removível', 'Confortável'],
    color: '#7ecbde',
  },
  {
    icon: <Zap size={24} />,
    category: 'Tratamento',
    title: 'Endodontia (Canal)',
    desc: 'Tratamento de canal com instrumentos rotatórios e localizador apical eletrônico para máxima precisão e conforto.',
    highlights: ['Sem dor', 'Sessão única', 'Alta precisão'],
    color: '#2a8caa',
  },
  {
    icon: <Activity size={24} />,
    category: 'Saúde',
    title: 'Periodontia',
    desc: 'Tratamento de gengivite e periodontite com laser e protocolo antibacteriano para devolver saúde às gengivas.',
    highlights: ['Tratamento a laser', 'Sem sangramento', 'Gengivas saudáveis'],
    color: '#c8a96e',
  },
];

const TreatmentCard: React.FC<{ t: typeof treatments[0]; delay: number }> = ({ t, delay }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={[styles.card, hovered ? styles.cardHovered : ''].join(' ')}
      style={{ '--card-color': t.color } as React.CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`Tratamento: ${t.title}`}
    >
      <div className={styles.cardTop}>
        <span className={styles.cardCategory}>{t.category}</span>
        <span className={styles.cardIcon}>{t.icon}</span>
      </div>
      <h3 className={styles.cardTitle}>{t.title}</h3>
      <p className={styles.cardDesc}>{t.desc}</p>

      <ul className={styles.highlights}>
        {t.highlights.map((h, i) => (
          <li key={i} className={styles.highlight}>
            <ChevronRight size={12} />
            {h}
          </li>
        ))}
      </ul>

      <div className={styles.cardAction}>
        <span className={styles.cardLink}>Saiba mais</span>
        <ChevronRight size={16} />
      </div>

      <div className={styles.cardGlow} />
    </div>
  );
};

const Treatments: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section className={styles.treatments} id="tratamentos" ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <SectionTag label="Tratamentos" />
          <h2 className={styles.heading}>
            Soluções completas <em>para cada sorriso</em>
          </h2>
          <p className={styles.sub}>
            Da prevenção à reabilitação, oferecemos todos os tratamentos com
            tecnologia de última geração e protocolos internacionais.
          </p>
        </div>

        <div className={[styles.grid, inView ? styles.gridVisible : ''].join(' ')}>
          {treatments.map((t, i) => (
            <TreatmentCard key={i} t={t} delay={i * 80} />
          ))}
        </div>

        <div className={styles.cta}>
          <Button size="lg">Falar com a Equipe</Button>
          <p className={styles.ctaNote}>Consulta inicial sem compromisso</p>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
