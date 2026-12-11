import React from 'react';
import { Cpu } from 'lucide-react';
import styles from '../styles/Login.module.css';

export default function LoginHeader() {
  return (
    <div className={styles.header}>
      <div className={styles.logoBox}>
        <Cpu className={styles.logoIcon} />
      </div>
      <h1 className={styles.title}>Administrador de Telemetría</h1>
      <p className={styles.subtitle}>
        Plataforma de Monitoreo de Recursos & Servidores
      </p>
    </div>
  );
}
