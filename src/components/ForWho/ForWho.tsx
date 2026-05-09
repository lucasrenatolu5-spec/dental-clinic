import React, { useState } from 'react';
import styles from './ForWho.module.css';
import SectionTag from '../UI/SectionTag';
import Button from '../UI/Button';
import { useInView } from '../../hooks/useInView';
import { Baby, Users, Briefcase, Heart } from 'lucide-react';

const audiences = [
  {
    icon: <Baby size={28} />,
    title: 'Crianças e Adolescentes',
    desc: 'Odontopediatria especializada para formar hábitos saudáveis desde cedo, em um ambiente lúdico e acolhedor.',
    items: ['Primeira consulta a partir de 1 ano', 'Ambiente infantil adaptado', 'Selante e flúor', 'Ortodontia preventiva'],
    color: '#7ecbde',
  },
  {
    icon: <Users size={28} />,
    title: 'Adultos e Famílias',
    desc: 'Tratamentos completos e personalizados para adultos de todas as idades, desde prevenção até reabilitação.',
    items: ['Check-up anual completo', 'Estética e clareamento', 'Implantes e próteses', 'Tratamento de canal'],
    color: '#2a8caa',
  },
  {
    icon: <Briefcase size={28} />,
    title: 'Profissionais e Executivos',
    desc: 'Horários estendidos, atendimento rápido e soluções premium para quem precisa de resultado com discrição.',
    items: ['Horários flexíveis', 'Atendimento express', 'Facetas e lentes', 'Plano corporativo'],
    color: '#c8a96e',
  },
  {
    icon: <Heart size={28} />,
    title: 'Terceira Idade',
    desc: 'Cuidado especial e paciente para idosos, com foco em reabilitação, próteses e qualidade de vida.',
    items: ['Próteses totais e parciais', 'Implantes adaptados', 'Tratamento de xerostomia', 'Atendimento domiciliar'],
    color: '#3fb3d8',
  },
];

const ForWho: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className={styles.section} id="para-quem" ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <SectionTag label="Para Quem" />
          <h2 className={styles.heading}>
            Cuidado para <em>toda a família</em>
          </h2>
          <p className={styles.sub}>
            Oferecemos tratamentos especializados para cada fase da vida,
            com equipes dedicadas a cada perfil de paciente.
          </p>
        </div>

        <div className={styles.grid}>
          {audiences.map((a, i) => (
            <div
              key={i}
              className={[
                styles.card,
                inView ? styles.cardVisible : '',
                active === i ? styles.cardActive : '',
              ].join(' ')}
              style={{
                '--card-color': a.color,
                transitionDelay: inView ? `${i * 100}ms` : '0ms',
              } as React.CSSProperties}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className={styles.cardIcon}>{a.icon}</div>
              <h3 className={styles.cardTitle}>{a.title}</h3>
              <p className={styles.cardDesc}>{a.desc}</p>
              <ul className={styles.cardItems}>
                {a.items.map((item, j) => (
                  <li key={j} className={styles.cardItem}>
                    <span className={styles.itemDot} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className={styles.cardBg} />
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Button size="lg">Agendar para minha família</Button>
        </div>
      </div>
    </section>
  );
};

export default ForWho;
