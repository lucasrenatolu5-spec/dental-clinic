import React from 'react';
import styles from './Team.module.css';
import SectionTag from '../UI/SectionTag';
import Button from '../UI/Button';
import { useInView } from '../../hooks/useInView';
import { Linkedin, Instagram } from 'lucide-react';

const team = [
  {
    name: 'Dra. Camila Resende',
    role: 'Diretora Clínica · Implantodontia',
    bio: 'Pós-graduada pela USP em Implantodontia. 14 anos de experiência transformando sorrisos com precisão e cuidado.',
    initials: 'CR',
    color: '#2a8caa',
    cro: 'CRO-PE 18.420',
  },
  {
    name: 'Dr. Felipe Andrade',
    role: 'Ortodontia · Alinhadores',
    bio: 'Especialista em Invisalign e tratamentos de Ortodontia Digital. Professor convidado em cursos de pós-graduação.',
    initials: 'FA',
    color: '#c8a96e',
    cro: 'CRO-PE 22.117',
  },
  {
    name: 'Dra. Juliana Motta',
    role: 'Odontopediatria · Prevenção',
    bio: 'Especialista em Odontopediatria com abordagem lúdica e humanizada. Referência no cuidado com crianças ansiosas.',
    initials: 'JM',
    color: '#7ecbde',
    cro: 'CRO-PE 19.885',
  },
  {
    name: 'Dr. Rafael Souza',
    role: 'Endodontia · Periodontia',
    bio: 'Mestre em Endodontia pela UFPE. Especialidade em casos complexos com uso de microscópio operatório.',
    initials: 'RS',
    color: '#3fb3d8',
    cro: 'CRO-PE 24.302',
  },
];

const Team: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section className={styles.section} id="equipe" ref={ref as React.RefObject<HTMLElement>}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <SectionTag label="Nossa Equipe" />
          <h2 className={styles.heading}>
            Especialistas apaixonados <em>pelo que fazem</em>
          </h2>
          <p className={styles.sub}>
            Cada profissional da Lumina Dental é selecionado não apenas pela excelência
            técnica, mas pela capacidade de cuidar com empatia genuína.
          </p>
        </div>

        <div className={styles.grid}>
          {team.map((member, i) => (
            <div
              key={i}
              className={[styles.card, inView ? styles.cardVisible : ''].join(' ')}
              style={{
                '--member-color': member.color,
                transitionDelay: inView ? `${i * 110}ms` : '0ms',
              } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <div className={styles.avatar} aria-hidden>
                  <span>{member.initials}</span>
                  <div className={styles.avatarRing} />
                </div>
                <div className={styles.socials}>
                  <button className={styles.socialBtn} aria-label="LinkedIn">
                    <Linkedin size={15} />
                  </button>
                  <button className={styles.socialBtn} aria-label="Instagram">
                    <Instagram size={15} />
                  </button>
                </div>
              </div>

              <div className={styles.info}>
                <h3 className={styles.name}>{member.name}</h3>
                <span className={styles.role}>{member.role}</span>
                <span className={styles.cro}>{member.cro}</span>
                <p className={styles.bio}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Button size="lg">Falar com Nossa Equipe</Button>
        </div>
      </div>
    </section>
  );
};

export default Team;
