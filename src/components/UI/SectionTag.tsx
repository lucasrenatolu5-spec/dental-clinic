import React from 'react';
import styles from './SectionTag.module.css';

interface SectionTagProps {
  label: string;
}

const SectionTag: React.FC<SectionTagProps> = ({ label }) => (
  <span className={styles.tag}>{label}</span>
);

export default SectionTag;
