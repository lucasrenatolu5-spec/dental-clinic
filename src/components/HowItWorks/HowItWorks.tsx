import React from 'react';
import styles from './HowItWorks.module.css';
import SectionTag from '../UI/SectionTag';
import Button from '../UI/Button';
import { useInView } from '../../hooks/useInView';
import { CalendarCheck, ClipboardList, Stethoscope, Star } from 'lucide-react';

const steps = [
  {
    icon: <CalendarCheck size={26} />,
    number: '01',
    title: 'Agendamento',
    desc: 'Agende pelo WhatsApp, telefone ou formulário online. Horários flexíveis inclusive aos sábados.',
  },
  {
    icon: <Stethoscope size={26} />,
    number: '02',
    title: 'Consulta Inicial',
    desc: 'Avaliação clínica completa com raio-X digital e mapeamento bucal. Conversamos sobre seus objetivos.',
  },
  {
    icon: <ClipboardList size={26} />,
    number: '03',
    title: 'Plano de Tratamento',
    desc: 'Apresentamos um plano personalizado e transparente, com opções de parcelamento e sem surpresas.',
  },
  {
    icon: <Star size={26} />,
    number: '04',
    title: 'Transformação',
    desc: 'Tratamento com acompanhamento próximo. Ao final, você tem o sorriso que sempre sonhou.',
  },
];

const HowItWorks: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section className={styles.section} id="atendimento" ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <SectionTag label="Como Funciona" />
          <h2 className={styles.heading}>
            Do agendamento ao <em>sorriso perfeito</em>
          </h2>
          <p className={styles.sub}>
            Nosso processo é pensado para que você tenha clareza, conforto
            e confiança em cada etapa da jornada.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div
              key={i}
              className={[styles.step, inView ? styles.stepVisible : ''].join(' ')}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className={styles.stepLine} />
              <div className={styles.stepHead}>
                <div className={styles.stepIconWrap}>
                  <span className={styles.stepIcon}>{s.icon}</span>
                  <span className={styles.stepNumber}>{s.number}</span>
                </div>
              </div>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Button size="lg">Falar com a Equipe</Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
