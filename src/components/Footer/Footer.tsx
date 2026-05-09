import React from 'react';
import styles from './Footer.module.css';
import Button from '../UI/Button';
import { Sparkles, MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* CTA Banner */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <div>
            <h2 className={styles.bannerTitle}>
              Pronto para transformar<br />
              <em>seu sorriso?</em>
            </h2>
            <p className={styles.bannerSub}>
              Agende sua avaliação gratuita e dê o primeiro passo.
            </p>
          </div>
          <Button size="lg">Agendar Agora</Button>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Sparkles size={18} />
            <span className={styles.logoText}>
              <span>Lumina</span>
              <span className={styles.logoSub}>Dental</span>
            </span>
          </div>
          <p className={styles.brandDesc}>
            Cuidado odontológico especializado em Recife, unindo tecnologia de ponta
            e atendimento humanizado para sorrisos saudáveis e confiantes.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Instagram" className={styles.social}><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook" className={styles.social}><Facebook size={18} /></a>
            <a href="#" aria-label="LinkedIn" className={styles.social}><Linkedin size={18} /></a>
          </div>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Tratamentos</h3>
          <ul className={styles.colLinks}>
            {['Clareamento Dental', 'Facetas e Lentes', 'Implantes Dentários', 'Ortodontia Invisível', 'Endodontia', 'Periodontia'].map((l) => (
              <li key={l}><a href="#tratamentos" className={styles.colLink}>{l}</a></li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Clínica</h3>
          <ul className={styles.colLinks}>
            {['Sobre Nós', 'Nossa Equipe', 'Como Funciona', 'Para Quem', 'Depoimentos'].map((l) => (
              <li key={l}><a href="#" className={styles.colLink}>{l}</a></li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Contato</h3>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={15} className={styles.contactIcon} />
              <span>Av. Boa Viagem, 3800, Sala 901<br />Boa Viagem, Recife – PE</span>
            </li>
            <li>
              <Phone size={15} className={styles.contactIcon} />
              <a href="tel:+5581999990000" className={styles.colLink}>(81) 99999-0000</a>
            </li>
            <li>
              <Mail size={15} className={styles.contactIcon} />
              <a href="mailto:contato@luminadental.com.br" className={styles.colLink}>contato@luminadental.com.br</a>
            </li>
            <li>
              <Clock size={15} className={styles.contactIcon} />
              <span>Seg–Sex: 8h–19h · Sáb: 8h–14h</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Lumina Dental. Todos os direitos reservados. · CRO-PE</p>
        <p>Site fictício criado para fins demonstrativos</p>
      </div>
    </footer>
  );
};

export default Footer;
