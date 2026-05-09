import React from 'react';
import styles from './About.module.css';
import SectionTag from '../UI/SectionTag';
import Button from '../UI/Button';
import { useInView } from '../../hooks/useInView';
import { Award, Heart, Microscope, Users } from 'lucide-react';

const pillars = [
  {
    icon: <Award size={22} />,
    title: 'Excelência Clínica',
    desc: 'Protocolos internacionais e certificações atualizadas que garantem o mais alto padrão de qualidade em cada procedimento.',
  },
  {
    icon: <Heart size={22} />,
    title: 'Cuidado Humanizado',
    desc: 'Atendimento empático, respeitoso e individualizado. Cada paciente é único e merece atenção especial.',
  },
  {
    icon: <Microscope size={22} />,
    title: 'Tecnologia de Ponta',
    desc: 'Scanner 3D, raio-X digital de baixa radiação, laser odontológico e materiais premium para resultados superiores.',
  },
  {
    icon: <Users size={22} />,
    title: 'Equipe Especializada',
    desc: 'Dentistas com pós-graduação e especialização em cada área da odontologia, garantindo diagnóstico preciso.',
  },
];

const About: React.FC = () => {
  const { ref, inView } = useInView();

  return (
    <section className={styles.about} id="sobre" ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={[styles.left, inView ? styles.visible : ''].join(' ')}>
          <SectionTag label="Sobre Nós" />
          <h2 className={styles.heading}>
            Mais do que uma clínica.<br />
            <em>Uma experiência.</em>
          </h2>
          <p className={styles.body}>
            Fundada em 2012, a <strong>Lumina Dental</strong> nasceu com um propósito claro:
            unir ciência, estética e acolhimento para transformar a saúde bucal de
            famílias em Recife. Hoje, somos referência regional em odontologia
            estética e de reabilitação.
          </p>
          <p className={styles.body}>
            Nossa clínica foi projetada para que você se sinta em um ambiente tranquilo,
            moderno e confiante desde o primeiro passo que dá pela porta.
          </p>
          <Button size="lg">Falar com a Equipe</Button>
        </div>

        <div className={[styles.right, inView ? styles.visible : ''].join(' ')}>
          {pillars.map((p, i) => (
            <div
              key={i}
              className={styles.pillar}
              style={{ animationDelay: inView ? `${i * 100}ms` : '0ms' }}
            >
              <span className={styles.pillarIcon}>{p.icon}</span>
              <div>
                <h3 className={styles.pillarTitle}>{p.title}</h3>
                <p className={styles.pillarDesc}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
