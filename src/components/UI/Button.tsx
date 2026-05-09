import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  className?: string;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  className = '',
  icon,
}) => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5581999990000?text=Olá! Gostaria de agendar uma consulta na Lumina Dental.', '_blank');
  };

  const handleClick = onClick ?? handleWhatsApp;
  const cls = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ');

  if (href) {
    return (
      <a href={href} className={cls}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={cls} onClick={handleClick} type="button">
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default Button;
